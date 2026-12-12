import { promisify } from "node:util";
import { execFile } from "node:child_process";
const runFile = promisify(execFile);

import { sharedStore, fail } from "./backend/shared.js";
import http from "node:http";
import { readFile, mkdir, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(process.env.VIDEO_DATA_DIR || path.join(root, "local-data"));
const dataFile = path.join(dataDir, "video-learning.json");
const port = Number(process.env.PORT || 5179);
let state;
let writes = Promise.resolve();

const json = (res, status, value) => {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(JSON.stringify(value));
};

async function loadState() {
  try {
    const parsed = JSON.parse(await readFile(dataFile, "utf8"));
    if (parsed.version !== 1 || !Array.isArray(parsed.library) || !Array.isArray(parsed.progress)) throw Error("invalid data");
    return parsed;
  } catch (error) {
    if (error.code !== "ENOENT") throw new Error("Kho video trên máy chủ không hợp lệ; giữ nguyên tệp để kiểm tra.");
    await mkdir(dataDir, { recursive: true });
    const initial = { version: 1, library: [], progress: [] };
    await writeFile(dataFile, JSON.stringify(initial, null, 2), "utf8");
    return initial;
  }
}

// Validate and mutate a working copy; readers only see successful disk writes.
function updateVideoState(userId, mutate) {
  const result = writes.then(async () => {
    const next = structuredClone(state);
    mutate(next);
    const temp = `${dataFile}.tmp`;
    await writeFile(temp, JSON.stringify(next, null, 2), "utf8");
    await rename(temp, dataFile);
    state = next;
    return currentFor(userId);
  });
  writes = result.catch(() => {});
  return result;
}

async function body(req) {
  let text = "";
  for await (const part of req) {
    text += part;
    if (text.length > 1_000_000) throw Object.assign(new Error("Nội dung gửi lên vượt quá giới hạn 1 MB."), { status: 413 });
  }
  try { return JSON.parse(text || "{}"); }
  catch { throw Object.assign(new Error("Dữ liệu JSON không hợp lệ."), { status: 400 }); }
}

function validUser(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) throw Object.assign(new Error("Tài khoản học chưa hợp lệ."), { status: 400 });
  return id;
}

function validYoutubeId(value) {
  return typeof value === "string" && /^[A-Za-z0-9_-]{11}$/.test(value);
}

function currentFor(userId) {
  return {
    library: state.library.filter((row) => row.studentId === userId),
    progress: state.progress.filter((row) => row.studentId === userId),
  };
}

function mergeRows(collection, incoming, userId, key) {
  if (!Array.isArray(incoming) || incoming.length > 500) throw Object.assign(new Error("Danh sách video vượt giới hạn."), { status: 400 });
  for (const row of incoming) {
    if (!row || Number(row.studentId) !== userId) continue;
    const index = collection.findIndex((saved) => saved.studentId === userId && saved[key] === row[key]);
    const safe = { ...row, studentId: userId };
    if (index < 0) collection.push(safe);
    else if (String(row.updatedAt || "") >= String(collection[index].updatedAt || "")) collection[index] = { ...collection[index], ...safe };
  }
}

function validateProgress(row, userId) {
  if (!row || Number(row.studentId) !== userId || !Number.isInteger(Number(row.lessonId)) || Number(row.lessonId) < 1)
    throw Object.assign(new Error("Bản ghi tiến độ không hợp lệ."), { status: 400 });
  const position = Number(row.position || 0);
  if (!Number.isFinite(position) || position < 0 || position > 7200) throw Object.assign(new Error("Vị trí video không hợp lệ."), { status: 400 });
  if (!Array.isArray(row.watchedSeconds) || row.watchedSeconds.length > 7200 || row.watchedSeconds.some((v) => !Number.isInteger(v) || v < 0 || v > 7200))
    throw Object.assign(new Error("Dữ liệu thời gian xem không hợp lệ."), { status: 400 });
  return { ...row, studentId: userId, lessonId: Number(row.lessonId), position, watchedSeconds: [...new Set(row.watchedSeconds)].sort((a, b) => a - b) };
}

const mime = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon", ".mp4": "video/mp4", ".webm": "video/webm" };

const shared = sharedStore(dataDir);
const cookieName = "lf_session";
// Limit failed password attempts per connection address over a short window.
const attempts = new Map();
const attemptWindow = 10 * 60 * 1000;
setInterval(() => {
  for (const [key, entry] of attempts) if (entry.until <= Date.now()) attempts.delete(key);
}, attemptWindow).unref();
// Sau proxy (Render, Nginx) mọi yêu cầu đến từ IP của proxy → đọc IP thật từ X-Forwarded-For khi TRUST_PROXY=1.
const clientAddress = (req) => process.env.TRUST_PROXY === "1"
  ? String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || req.socket.remoteAddress
  : req.socket.remoteAddress;
const cookie = (token, seconds) => `${cookieName}=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${seconds}${process.env.COOKIE_SECURE === "1" ? "; Secure" : ""}`;
async function discover(channel) {
  if (typeof channel !== "string" || !channel.trim() || channel.length > 300) fail(400,"Thông tin kênh không hợp lệ.");
  let result;
  try {
    const { stdout } = await runFile("python3",[path.join(root,"backend/youtube_feed.py"),channel],{timeout:20000});
    result=JSON.parse(stdout);
  } catch { fail(503,"Chưa đọc được kênh. Kiểm tra Python 3 và kết nối YouTube."); }
  if(result.error) fail(result.status,result.error);
  return result;
}
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    if (url.pathname.startsWith("/api/")) {
      const token = (req.headers.cookie || "").match(/(?:^|; *)lf_session=([a-f0-9]{64})(?:;|$)/)?.[1] || "";
      const user = shared.user(token);
      function requireRole(...roles) {
        if (!user) fail(401,"Hãy đăng nhập để tiếp tục.");
        if (!roles.includes(user.role)) fail(403,"Tài khoản không có quyền thao tác.");
      }
      if (req.method === "POST" && req.headers["content-type"]?.split(";")[0] !== "application/json")
        fail(415,"Hãy gửi dữ liệu JSON.");
      if (req.method !== "GET" && req.headers.origin && new URL(req.headers.origin).host !== req.headers.host)
        fail(403,"Nguồn yêu cầu không hợp lệ.");
      if (req.method === "GET" && url.pathname === "/api/auth/session") return json(res,200,{user});
      if (req.method === "POST" && ["/api/auth/login","/api/auth/register"].includes(url.pathname)) {
        const data = await body(req);
        if (!data || typeof data !== "object") fail(400,"Thông tin tài khoản không hợp lệ.");
        const key = clientAddress(req) + url.pathname;
        let limit = attempts.get(key);
        if (!limit || limit.until <= Date.now()) {
          limit = {count:0,until:Date.now()+attemptWindow};
          attempts.set(key,limit);
        }
        if (limit.count >= 25) fail(429,"Đã thử quá nhiều lần. Vui lòng thử lại sau.");
        limit.count++;
        const signingIn = url.pathname.endsWith("/login");
        const account = signingIn ? await shared.authenticate(data) : await shared.create(data);
        if (signingIn) limit.count--;
        shared.end(token);
        res.setHeader("Set-Cookie",cookie(shared.start(account.id),28800));
        return json(res,200,{user:account});
      }
      if (req.method === "POST" && url.pathname === "/api/auth/logout") {
        shared.end(token); res.setHeader("Set-Cookie",cookie("",0)); return json(res,200,{ok:true});
      }
      // Quản trị tài khoản: vai trò lấy từ phiên server, không tin dữ liệu client.
      if (url.pathname === "/api/admin/users") {
        requireRole("admin");
        if (req.method === "POST") {
          const saved = await shared.saveAccount(user, await body(req));
          return json(res, 200, {user: saved, users: shared.accounts()});
        }
        if (req.method === "GET") return json(res, 200, {users: shared.accounts()});
      }
      if (req.method === "GET" && url.pathname === "/api/admin/audit") {
        requireRole("admin");
        return json(res, 200, {entries: shared.auditLog(url.searchParams.get("limit"))});
      }
      if (url.pathname === "/api/coursework") {
        requireRole("student","teacher","admin");
        if(req.method==="POST") shared.courses.write(user,(await body(req)).operations);
        return json(res,200,shared.courses.snapshot(user));
      }
      if (req.method === "GET" && url.pathname === "/api/library") {
        requireRole("teacher","admin","student"); return json(res,200,shared.library());
      }
      if (url.pathname.startsWith("/api/sources") || url.pathname === "/api/youtube/channel") {
        requireRole("teacher","admin");
        if (req.method==="GET" && url.pathname==="/api/youtube/channel") return json(res,200,await discover(url.searchParams.get("channel")));
        if (req.method==="GET" && url.pathname==="/api/sources") return json(res,200,shared.manage());
        if (req.method==="POST" && url.pathname==="/api/sources/import") {
          const {channel,sourceId}=await body(req);
          const feed=await discover(channel);
          try { shared.import(feed,sourceId); } catch(e) { if (e.code) throw e; fail(409,e.message); }
          return json(res,200,{name:feed.name,count:feed.videos.length});
        }
        if(req.method==="POST" && url.pathname==="/api/sources/edit") {
          try { shared.edit(await body(req)); } catch(e) { if (e.status || e.code) throw e; fail(400,e.message); }
          return json(res,200,{ok:true});
        }
      }
      if (req.method === "GET" && url.pathname === "/api/health") return json(res, 200, { ok: true, service: "linguaflow-video-api", version: 1 });
      if (req.method === "POST" && url.pathname === "/api/video/sync") {
        requireRole("student");
        const data = await body(req);
        const userId = validUser(data.userId);
        if (userId !== user.id) fail(403,"Sai chủ sở hữu dữ liệu.");
        const library = data.library ?? [];
        const progress = data.progress ?? [];
        if (!Array.isArray(library) || !Array.isArray(progress) || library.length > 500 || progress.length > 500)
          throw Object.assign(new Error("Danh sách video vượt giới hạn."), { status: 400 });
        for (const row of library) {
          if (!row || !validYoutubeId(row.youtubeId) || typeof row.title !== "string" || !row.title.trim() || row.title.length > 120)
            throw Object.assign(new Error("Thông tin video YouTube không hợp lệ."), { status: 400 });
          row.studentId = userId;
        }
        const checked = progress.map(row => validateProgress(row, userId));
        const saved = await updateVideoState(userId, next => {
          mergeRows(next.library, library, userId, "youtubeId");
          mergeRows(next.progress, checked, userId, "lessonId");
        });
        return json(res, 200, saved);
      }
      const removeMatch = url.pathname.match(/^\/api\/video\/library\/([A-Za-z0-9_-]{11})$/);
      if (req.method === "DELETE" && removeMatch) {
        requireRole("student");
        const userId = validUser(url.searchParams.get("userId"));
        if (userId !== user.id) fail(403,"Sai chủ sở hữu dữ liệu.");
        const saved = await updateVideoState(userId, next => {
          next.library = next.library.filter(row => !(row.studentId === userId && row.youtubeId === removeMatch[1]));
        });
        return json(res, 200, saved);
      }
      return json(res, 404, { error: "Không tìm thấy API." });
    }

    if (!new Set(["GET", "HEAD"]).has(req.method)) return json(res, 405, { error: "Phương thức không hỗ trợ." });
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === "/") pathname = "/index.html";
    const file = path.resolve(root, `.${pathname}`);
    if (!file.startsWith(`${root}${path.sep}`)) return json(res, 403, { error: "Đường dẫn không hợp lệ." });
    if (file === dataDir || file.startsWith(`${dataDir}${path.sep}`) || [".git", ".aws", ".codex", ".agents"].some((name) => file.includes(`${path.sep}${name}${path.sep}`)) || path.basename(file).startsWith(".env"))
      return json(res, 404, { error: "Không tìm thấy tệp." });
    // Windows trả "pages\\x.html"; chuẩn hóa về "/" để danh sách cho phép bên dưới khớp trên mọi hệ điều hành.
    const relative = path.relative(root,file).split(path.sep).join("/");
    if (!/^(index\.html|404\.html|db\.json|(?:css|assets|js|pages)\/.+)$/.test(relative)) return json(res,404,{error:"Không tìm thấy tệp."});
    let contents = await readFile(file);
    if (relative === "pages/student-personal-learning.html") {
      const token = (req.headers.cookie || "").match(/(?:^|; *)lf_session=([a-f0-9]{64})(?:;|$)/)?.[1] || "";
      if (shared.user(token)?.role !== "student") { res.writeHead(302,{Location:"/pages/student-dashboard.html"}); return res.end(); }
    }
    if (file.endsWith(".html")) contents = contents.toString().replace("<head>", '<head><meta name="linguaflow-backend" content="shared">');

    res.writeHead(200, { "Cache-Control": "no-store", "Content-Type": mime[path.extname(file)] || "application/octet-stream", "X-Content-Type-Options": "nosniff" });
    res.end(req.method === "HEAD" ? undefined : contents);
  } catch (error) {
    json(res, error.status || (error.code === "ENOENT" ? 404 : 500), { error: error.message || "Lỗi máy chủ." });
  }
});

state = await loadState();
// Khởi tạo admin từ biến môi trường khi chưa có admin nào (dùng cho host có ổ đĩa tạm như Render Free:
// mỗi lần khởi động lại CSDL trống, admin vẫn đăng nhập được). Mật khẩu không bao giờ nằm trong mã.
if (process.env.LF_ADMIN_EMAIL && process.env.LF_ADMIN_PASSWORD && !shared.accounts().some((a) => a.role === "admin")) {
  try {
    const admin = await shared.create({ name: process.env.LF_ADMIN_NAME || "Quản trị viên", email: process.env.LF_ADMIN_EMAIL, password: process.env.LF_ADMIN_PASSWORD }, "admin");
    console.log(`Đã khởi tạo admin #${admin.id} từ biến môi trường.`);
  } catch (error) {
    console.error(`Không khởi tạo được admin: ${error.message}`);
  }
}
const host = process.env.HOST || "127.0.0.1";
server.listen(port, host, () => console.log(`LinguaFlow: http://${host}:${server.address().port}`));

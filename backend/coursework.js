import {readFileSync} from "node:fs";
import {adaptCurriculum} from "../js/domain/curriculum.js";
export function coursework(db) {
  db.exec("CREATE TABLE IF NOT EXISTS coursework(id INTEGER PRIMARY KEY, data TEXT)");
  const entities=["topics","vocabSets","flashcards","quizzes","listeningLessons","assignments","submissions","drafts"];
  if(!db.prepare("SELECT id FROM coursework").get()) {
    const seed=adaptCurriculum(JSON.parse(readFileSync(new URL("../assets/data/db.json",import.meta.url))));
    const state=Object.fromEntries(entities.map(e=>[e,["assignments","submissions","drafts"].includes(e)?[]:seed[e]||[]]));
    db.prepare("INSERT INTO coursework VALUES(1,?)").run(JSON.stringify(state));
  }
  const read=()=>JSON.parse(db.prepare("SELECT data FROM coursework").get().data);
  const error=(message)=>{throw Object.assign(Error(message),{status:403});};
  return {
    snapshot(user) {
      const s=read();
      s.users=db.prepare("SELECT id,name,email,role,level,COALESCE(status,'active') status FROM accounts").all();
      if(user.role!=="admin") s.users=s.users.filter(u=>u.status==="active");
      if(user.role==="student") {
        s.users=s.users.filter(u=>u.id===user.id);
        s.assignments=s.assignments.filter(a=>a.studentIds.includes(user.id));
        s.submissions=s.submissions.filter(a=>a.studentId===user.id);
        for(const e of ["topics","vocabSets","quizzes","listeningLessons"]) s[e]=s[e].filter(r=>r.status==="active");
        s.flashcards=s.flashcards.filter(r=>s.vocabSets.some(v=>v.id===r.setId));
      } else if(user.role!=="admin") {
        s.assignments=s.assignments.filter(a=>a.teacherId===user.id);
        s.submissions=s.submissions.filter(a=>s.assignments.some(v=>v.id===a.assignmentId));
      }
      s.drafts=s.drafts.filter(a=>a.studentId===user.id);
      return s;
    },
    write(user,operations) {
      if(!Array.isArray(operations)||operations.length>30) error("Yêu cầu không hợp lệ.");
      db.exec("BEGIN IMMEDIATE");
      try {
        const s=read();
        for(const {entity,values:v} of operations) {
          if(!entities.includes(entity)||!v) error("Loại dữ liệu chưa hỗ trợ.");
          const rows=s[entity];
          const own=["submissions","drafts"].includes(entity);
          // Sinh viên chỉ được chạm bài của chính mình: tìm theo (studentId, assignmentId), bỏ qua id gửi lên
          // để không ghi đè bài nộp của người khác bằng cách đoán id.
          const old=own&&user.role==="student"
            ? rows.find(r=>r.studentId===user.id&&r.assignmentId===v.assignmentId)
            : rows.find(r=>r.id===v.id);
          if(old && v.updatedAt && old.updatedAt!==v.updatedAt) error("Dữ liệu đã thay đổi. Hãy tải lại.");
          let value={...old,...v};
          if(["submissions","drafts"].includes(entity)) {
            const a=s.assignments.find(a=>a.id===value.assignmentId);
            if(!a) error("Không có bài giao.");
            if(user.role==="student") {
              if(!a.studentIds.includes(user.id)||a.status!=="active"||old?.status==="graded"||(!a.allowLate&&Date.parse(a.dueAt)<Date.now())) error("Bài giao đã khóa hoặc không thuộc tài khoản.");
              if(typeof v.text!=="string"||v.text.length>10000||(entity==="submissions"&&v.text.trim().length<30)) error("Nội dung bài chưa hợp lệ.");
              value={...old,assignmentId:a.id,studentId:user.id,text:v.text,audioMeta:v.audioMeta,status:entity==="drafts"?"draft":"pending",score:null,feedback:"",submittedAt:new Date().toISOString()};
            } else {
              if(entity!=="submissions"||!old||a.teacherId!==user.id||typeof v.score!=="number"||v.score<0||v.score>10||typeof v.feedback!=="string"||v.feedback.trim().length<10) error("Không có quyền chấm hoặc điểm chưa hợp lệ.");
              value={...old,score:v.score,feedback:v.feedback,status:"graded",graderId:user.id,gradedAt:new Date().toISOString()};
            }
          } else {
            if(!["teacher","admin"].includes(user.role)) error("Chỉ giảng viên được quản lý học liệu.");
            // Chủ sở hữu thẻ là chủ bộ thẻ HIỆN TẠI của thẻ (old.setId), không phải bộ đích gửi lên.
            const owner=entity==="assignments"?old?.teacherId:entity==="flashcards"?s.vocabSets.find(r=>r.id===old?.setId)?.ownerId:old?.ownerId;
            if(old&&owner!==user.id&&user.role!=="admin") error("Bạn không sở hữu học liệu.");
            if(entity==="assignments") {
              if(!Array.isArray(value.studentIds)||!value.studentIds.length||!Number.isFinite(Date.parse(value.dueAt))) error("Danh sách sinh viên hoặc hạn nộp chưa hợp lệ.");
              for(const id of value.studentIds) if(!db.prepare("SELECT id FROM accounts WHERE id=? AND role='student' AND COALESCE(status,'active')='active'").get(id)) error("Sinh viên không tồn tại.");
              if(value.resourceId&&!s[value.resourceType]?.some(r=>r.id===value.resourceId&&r.status==="active")) error("Học liệu không khả dụng.");
              if(s.submissions.some(r=>r.assignmentId===old?.id&&!value.studentIds.includes(r.studentId))) error("Không bỏ sinh viên đã nộp.");
              value.teacherId=user.id;
            } else value.ownerId=old?.ownerId||user.id;
            if(entity==="flashcards"&&!s.vocabSets.some(r=>r.id===value.setId&&r.ownerId===user.id)) error("Bộ thẻ không thuộc tài khoản.");
            if(entity!=="assignments" && !String(value.title||value.name||value.word||"").trim()) error("Cần tên học liệu.");
          }
          value.id=old?.id||Math.max(0,...rows.map(r=>r.id))+1;
          value.status ||= "active";
          value.updatedAt=new Date().toISOString();
          if(old) rows[rows.indexOf(old)]=value; else rows.push(value);
          if(entity==="submissions"&&user.role==="student") s.drafts=s.drafts.filter(d=>!(d.assignmentId===value.assignmentId&&d.studentId===user.id));
        }
        db.prepare("UPDATE coursework SET data=? WHERE id=1").run(JSON.stringify(s));
        db.exec("COMMIT");
      } catch(e) {db.exec("ROLLBACK");throw e;}
    }
  };
}

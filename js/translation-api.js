const ENDPOINT = "https://api.mymemory.translated.net/get";

// Chỉ gửi từ/cụm từ người học chủ động tra; bản dịch không tự lưu vào hồ sơ.
export async function translateEnglishToVietnamese(text, { signal } = {}) {
  const query = String(text || "").trim();
  if (!query || query.length > 500) {
    throw new Error("Nhập từ hoặc cụm từ tiếng Anh tối đa 500 ký tự.");
  }
  const params = new URLSearchParams({ q: query, langpair: "en|vi" });
  const response = await fetch(`${ENDPOINT}?${params}`, {
    signal,
    headers: { Accept: "application/json" },
  });
  if (!response.ok) throw new Error(`API dịch đang lỗi (HTTP ${response.status}).`);
  const payload = await response.json();
  if (payload.responseStatus !== 200 || !payload.responseData?.translatedText) {
    throw new Error(payload.responseDetails || "API chưa có bản dịch cho cụm này.");
  }
  return String(payload.responseData.translatedText)
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

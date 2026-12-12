const endpoint = "/api/video/sync";

/** Gộp dữ liệu cục bộ với máy chủ, không xóa dữ liệu cũ khi mới nâng cấp. */
export async function syncVideoBackend(api, user) {
  const local = api.snapshot();
  const payload = {
    userId: user.id,
    library: local.personalVideoLibrary.filter((row) => row.studentId === user.id),
    progress: local.videoProgress.filter((row) => row.studentId === user.id),
  };
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Không đồng bộ được dữ liệu video.");

  await api.transaction((db, put) => {
    for (const row of result.library || []) put("personalVideoLibrary", row);
    for (const row of result.progress || []) put("videoProgress", row);
  });
  return true;
}

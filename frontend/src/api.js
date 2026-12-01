const API_URL = "http://127.0.0.1:8000";

export async function dubVideo(videoFile) {
  const formData = new FormData();

  formData.append("file", videoFile);

  const response = await fetch(`${API_URL}/dub`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || "Video dubbing failed");
  }

  return await response.json();
}
import api from "./api";

export async function refreshAccessToken() {
  try {
    const res = await api.post("/api/refresh");
    return res.data.accessToken;
  } catch (err) {
    return null;
  }
}

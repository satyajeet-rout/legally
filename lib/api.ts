import axios from "axios";
import { refreshAccessToken } from "./refresh";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true
});

// ----- Interceptor -----
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If the refresh endpoint itself failed → STOP
    if (originalRequest.url.includes("/refresh")) {
      return Promise.reject(error);
    }

    // If we get 401 → token expired
    if (error.response?.status === 401) {
      const newToken = await refreshAccessToken();

      // If refresh worked → retry original request
      if (newToken) {
        originalRequest.headers["Authorization"] = `Bearer ${newToken}`;
        return api(originalRequest);
      }

      // Refresh failed → logout user
      return Promise.reject(error);
    }

    return Promise.reject(error);
  }
);

export default api;

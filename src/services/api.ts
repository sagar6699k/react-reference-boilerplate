import axios from "axios";
import { refreshAuthSession } from "./auth.service";

const API_BASE_URL = import.meta.env.VITE_API_URL || "https://dummyjson.com/";

const api = axios.create({
  baseURL: API_BASE_URL,
  // withCredentials: true, // cookies automatically sent
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Request Interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("app_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// ✅ Response Interceptor
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;

    // if no response → ignore
    if (!error.response) {
      return Promise.reject(error);
    }

    // if not our API → ignore
    if (!originalRequest?.url?.startsWith("/")) {
      return Promise.reject(error);
    }

    // if already retried → logout
    if (originalRequest._retry) {
      localStorage.removeItem("access_token");
      window.location.href = "/signin";
      return Promise.reject(error);
    }

    // skip refresh for auth APIs
    if (
      originalRequest.url?.includes("/auth/login") ||
      originalRequest.url?.includes("/auth/refresh")
    ) {
      return Promise.reject(error);
    }

    if (error.response?.status === 401) {
      originalRequest._retry = true;

      try {
        await refreshAuthSession();
        return api(originalRequest);
      } catch (e) {
        localStorage.removeItem("access_token");
        window.location.href = "/signin";
      }
    }

    return Promise.reject(error);
  },
);

export default api;

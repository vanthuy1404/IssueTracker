import axios from "axios";
import type { InternalAxiosRequestConfig, AxiosError } from "axios";

const api = axios.create({
  baseURL: "/api",
  withCredentials: true
});

// Request interceptor
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("access_token");

    if (token) {
      config.headers.set("Authorization", `Bearer ${token}`);
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
let isRefreshing = false;
let failedQueue: {
  resolve: (token: string) => void;
  reject: (err: any) => void;
}[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(p => {
    if (error) {
      p.reject(error);
    } else {
      p.resolve(token!);
    }
  });
  failedQueue = [];
};

api.interceptors.response.use(
  response => response,

  async (error: AxiosError) => {
    const originalRequest: any = error.config;

    // Không có response → lỗi network / CORS
    if (!error.response) {
      return Promise.reject(error);
    }

    // Không phải 401 → bỏ qua
    if (error.response.status !== 401) {
      return Promise.reject(error);
    }

    // Tránh loop vô hạn
    if (originalRequest._retry) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    // Nếu đang refresh → đợi
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({
          resolve: (token: string) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            resolve(api(originalRequest));
          },
          reject
        });
      });
    }

    isRefreshing = true;

    try {
      //  Gọi refresh
      const res = await api.post("/auth/refresh");
      const newToken = (res.data as any).access_token;

      // Lưu token mới
      localStorage.setItem("access_token", newToken);

      processQueue(null, newToken);

      // Retry request cũ
      originalRequest.headers.Authorization = `Bearer ${newToken}`;
      return api(originalRequest);

    } catch (refreshError) {
      processQueue(refreshError, null);

      // Refresh fail → logout
      localStorage.removeItem("access_token");
      window.location.href = "/login";

      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);

export default api;

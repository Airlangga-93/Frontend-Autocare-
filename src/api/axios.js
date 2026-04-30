import axios from "axios"; 

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
  timeout: 10000, 
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json",
  },
  withCredentials: true, 
});

// Helper untuk mengambil CSRF cookie
export const getCsrfToken = () => 
  axios.get("http://127.0.0.1:8000/sanctum/csrf-cookie", { withCredentials: true });

// --- INTERCEPTOR REQUEST ---
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// --- INTERCEPTOR RESPONSE ---
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Jika server merespon 401 (Unauthorized)
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("token");
      // Optional: window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
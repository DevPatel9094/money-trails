import axios from "axios";

// Configure default axios instance targeting backend port
const api = axios.create({
  baseURL: "http://localhost:3000",
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      config.headers.token = token; // Needed for legacy admin auth check
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;

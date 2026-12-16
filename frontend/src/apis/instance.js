
import axios from "axios";

const defaultApiUrl = import.meta.env.PROD
  ? "https://mern-realtime-chat-app-3dum.onrender.com/api"
  : "http://localhost:8001/api";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || defaultApiUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Handle API errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.log("Unauthorized: Please login again");
    }

    return Promise.reject(error);
  }
);

export default api;

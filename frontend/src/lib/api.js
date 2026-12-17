import axios from "axios";

// JWT Token Storage Key
export const TOKEN_KEY = "quixotic_crm_token";

// Backend API URL
const baseURL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Create Axios Instance
const api = axios.create({
  baseURL,
  timeout: 15000,
});

// Automatically attach JWT Token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_KEY);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Handle API Responses and Errors
api.interceptors.response.use(
  (response) => response.data,

  (error) => {
    const status = error.response?.status;

    const message =
      error.response?.data?.message ||
      error.message ||
      "Something went wrong";

    // Remove invalid or expired token
    if (
      status === 401 &&
      error.config?.url !== "/auth/login" &&
      error.config?.url !== "/auth/register"
    ) {
      localStorage.removeItem(TOKEN_KEY);
    }

    return Promise.reject({ status, message });
  }
);

export default api;
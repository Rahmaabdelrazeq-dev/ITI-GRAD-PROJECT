import axios from "axios";

const api = axios.create({
  baseURL: "https://dashboard.alsabaa.org/api/",
});

// Request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token") || sessionStorage.getItem("token");
  if (token && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response
api.interceptors.response.use(
  (res) => res,
  (error) => {
    const status = error.response?.status;
    const url = error.response?.config.url;

    if (status === 401 && !url.includes("/auth/candidate/login")) {
      document.dispatchEvent(new Event("unauthorized"));
    }

    return Promise.reject(error);
  }
);

export default api;

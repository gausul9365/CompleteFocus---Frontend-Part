import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

const api = axios.create({ baseURL: API_URL });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("cf_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const http = {
  get: async (url) => (await api.get(url)).data,
  post: async (url, body) => (await api.post(url, body)).data,
  put: async (url, body) => (await api.put(url, body)).data,
  del: async (url) => (await api.delete(url)).data,
};

export { API_URL };
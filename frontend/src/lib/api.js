import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const api = axios.create({ baseURL: API });

// Attach token for admin requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("aicj_admin_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const submitLead = (data) => api.post("/leads", data).then((r) => r.data);
export const submitBooking = (data) =>
  api.post("/bookings", data).then((r) => r.data);

export const adminLogin = (username, password) =>
  api.post("/auth/login", { username, password }).then((r) => r.data);
export const adminMe = () => api.get("/auth/me").then((r) => r.data);
export const adminListLeads = (filters = {}) =>
  api.get("/leads", { params: filters }).then((r) => r.data);
export const adminListBookings = () =>
  api.get("/bookings").then((r) => r.data);
export const adminStats = () => api.get("/stats").then((r) => r.data);
export const exportLeadsCsv = () =>
  api.get("/leads/export", { responseType: "blob" }).then((r) => r.data);

export const sendChat = (sessionId, message, jenjang) =>
  api
    .post("/chat", { session_id: sessionId, message, jenjang })
    .then((r) => r.data);

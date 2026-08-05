export const SERVER_URL = "https://ai-ticket-assistant-5kvw.onrender.com/api";

export const authHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

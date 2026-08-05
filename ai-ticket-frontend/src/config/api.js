export const SERVER_URL =
  import.meta.env.VITE_SERVER_URL || "http://localhost:3000/api";

export const authHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

import { api } from "./api";

/* ==========================
   GET ALL USERS (ADMIN)
========================== */
export const getUsers = async () => {
  const response = await api.get("/api/users");
  return response.data.users;
};

/* ==========================
   DELETE USER (ADMIN)
========================== */
export const deleteUser = async (id) => {
  const response = await api.delete(`/api/users/${id}`);
  return response.data;
};

/* ==========================
   CURRENT USER
========================== */
export const getUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};

/* ==========================
   LOGOUT
========================== */
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

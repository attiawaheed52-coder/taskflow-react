import { api } from "./api";

/* ===========================
   REFRESH SYSTEM (optional)
=========================== */

let listeners = [];

// Notify UI to refresh
export const notifyRefresh = () => {
  listeners.forEach((cb) => cb());
};

// Subscribe to refresh events
export const subscribeRefresh = (callback) => {
  listeners.push(callback);

  return () => {
    listeners = listeners.filter((cb) => cb !== callback);
  };
};

const normalizeTaskPayload = (task) => ({
  ...task,
  ...(task.status ? { status: task.status.toLowerCase() } : {}),
  ...(task.priority ? { priority: task.priority.toLowerCase() } : {}),
  ...(task.dueDate === "" ? { dueDate: undefined } : {}),
});

/* ===========================
   TASK APIs (AXIOS PROMISES)
=========================== */

// GET ALL TASKS
export const getTasks = async () => {
  const response = await api.get("/api/tasks");
  return response.data.tasks;
};

// GET TASK BY ID
export const getTaskById = async (id) => {
  const response = await api.get(`/api/tasks/${id}`);
  return response.data.task;
};

// ADD TASK
export const addTask = async (task) => {
  const response = await api.post("/api/tasks", normalizeTaskPayload(task));

  notifyRefresh();
  return response.data.task;
};

// UPDATE TASK
export const updateTask = async (id, task) => {
  const response = await api.put(
    `/api/tasks/${id}`,
    normalizeTaskPayload(task)
  );

  notifyRefresh();
  return response.data.task;
};

// DELETE TASK
export const deleteTask = async (id) => {
  const response = await api.delete(`/api/tasks/${id}`);

  notifyRefresh();
  return response.data;
};

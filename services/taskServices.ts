import API from "./api";

export const getTasks = async () => {
  const res = await API.get("/tasks");
  return res.data;
};

export const getTaskById = async (id: string) => {
  const res = await API.get(`/tasks/${id}`);
  return res.data;
};

export const createTask = async (data: {
  title: string;
  description?: string;
}) => {
  const res = await API.post("/tasks", data);
  return res.data;
};

export const updateTask = async (
  id: string,
  data: {
    title?: string;
    description?: string;
    completed?: boolean;
  },
) => {
  const res = await API.put(`/tasks/${id}`, data);
  return res.data;
};

export const deleteTask = async (id: string) => {
  const res = await API.delete(`/tasks/${id}`);
  return res.data;
};

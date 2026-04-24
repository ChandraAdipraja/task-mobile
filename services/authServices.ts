import API from "./api";

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export const registerUser = async (payload: RegisterPayload) => {
  const res = await API.post("/auth/register", payload);
  return res.data;
};

export const loginUser = async (payload: LoginPayload) => {
  const res = await API.post("/auth/login", payload);
  return res.data;
};

export const getMe = async () => {
  const res = await API.get("/auth/me");
  return res.data;
};

export const logoutUser = async () => {
  const res = await API.post("/auth/logout");
  return res.data;
};

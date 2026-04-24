import axios from "axios";
import { getAccessToken } from "../store/authStorage";

const API = axios.create({
  baseURL: "http://192.168.1.33:4000/api",
  timeout: 10000,
});

API.interceptors.request.use(async (config) => {
  const token = await getAccessToken();

  console.log("TOKEN FROM STORAGE:", token);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  console.log("FINAL HEADERS:", config.headers);

  return config;
});

export default API;

import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND,
  withCredentials: true, // important if backend sets cookies
});

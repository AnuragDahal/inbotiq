import { API } from "@/constants/api";
import { api } from "@/lib/axios";
import axios from "axios";
import Cookies from "js-cookie";
export interface AuthProps {
  signup: () => void;
  login: () => void;
  profile: () => void;
}

interface SignUpData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: string;
}
interface SignInData {
  email: string;
  password: string;
}

export default function useAuth() {
  const signup = async (data: SignUpData) => {
    console.log(`${process.env.NEXT_PUBLIC_BACKEND}`);
    console.log(`${API.SIGNUP}`);
    const response = await axios.post(API.SIGNUP, data);
    return response.data;
  };

  const login = async (data: SignInData) => {
    const response = await api.post(API.LOGIN, data);
    const { message, statusCode, status } = response.data;
    const { role, accessToken } = response.data.data;
    // Set the role in cookies
    Cookies.set("accessToken", accessToken, { path: "/" });
    Cookies.set("role", role, { path: "/" });

    return { message, statusCode, status };
  };

  const logout = () => {
    Cookies.remove("accessToken", { path: "/" });
    Cookies.remove("role", { path: "/" });
  };
  const profile = async (token: string) => {
    const response = await api.get(API.PROFILE, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  };
  return { signup, login, profile, logout };
}

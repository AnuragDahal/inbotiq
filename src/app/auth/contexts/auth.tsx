import { createContext, useContext, useState } from "react";

export interface AuthProps {
  login: (role: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthProps | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [role, setRole] = useState<string>("user");
  const login = async (newRole: string) => {
    // perform the login as per the user role

    localStorage.setItem("role", role);
    setRole(newRole);
    console.log(`Logged in as ${role}`);
  };

  const logout = async () => {
    setRole("user");
  };

  return (
    <AuthContext.Provider value={{ login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

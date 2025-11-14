"use client";

import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import useAuth from "@/hooks/use-auth";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  const { logout } = useAuth();
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const userRole = Cookies.get("role");
    setRole(userRole || null);
  }, []);

  const handleLogout = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    logout();
    // Clear the role state immediately
    setRole(null);
    // Small delay to ensure cookies are removed before redirect
    await new Promise((resolve) => setTimeout(resolve, 100));
    router.push("/auth/sign-in");
  };

  if (!role) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-lg text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome</h1>
        <p className="text-lg text-muted-foreground mb-2">
          You are logged in as
        </p>
        <p className="text-2xl font-semibold mb-8">
          {role.charAt(0).toUpperCase() + role.slice(1)}
        </p>
        <Button onClick={handleLogout} variant="outline">
          Logout
        </Button>
      </div>
    </div>
  );
}

"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [role, setRole] = useState<"user" | "admin" | null>(null);

  useEffect(() => {
    const roleParam = searchParams.get("role") as "user" | "admin" | null;
    setRole(roleParam || "user");
  }, [searchParams]);

  const handleLogout = () => {
    router.push("/auth/sign-in");
  };

  if (!role) {
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome</h1>
        <p className="text-lg text-muted-foreground mb-2">
          You are logged in as a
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

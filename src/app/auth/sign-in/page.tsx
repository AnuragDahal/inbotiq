"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SignInForm } from "@/app/auth/_components/sign-in-form";

export default function SignIn() {
  const [role, setRole] = useState<"user" | "admin">("user");

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Sign In</h1>
          <p className="text-muted-foreground">Access your account</p>
        </div>

        <Tabs
          value={role}
          onValueChange={(value) => setRole(value as "user" | "admin")}
          className="mb-8"
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="user">User</TabsTrigger>
            <TabsTrigger value="admin">Admin</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Sign In Form */}
        <div className="border rounded-lg p-6 mb-6">
          <SignInForm role={role} />
        </div>

        {/* Footer */}
        <div className="text-center space-y-4">
          <p className="text-muted-foreground">
            Don't have an account?{" "}
            <Link href="/auth/sign-up" className="font-medium hover:underline">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

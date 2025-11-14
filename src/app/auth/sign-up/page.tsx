"use client";

import { SignUpForm } from "@/app/auth/_components/sign-up-form";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function SignUp() {
  const [role, setRole] = useState<"user" | "admin">("user");
  useEffect(() => {
    console.log(`${process.env.NEXT_PUBLIC_BACKEND}`);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">Sign Up</h1>
          <p className="">Create your new account</p>
        </div>

        {/* Role Tabs */}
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

        {/* Sign Up Form */}
        <div className="border rounded-lg p-6 mb-6">
          <SignUpForm role={role} />
        </div>

        {/* Footer */}
        <div className="text-center space-y-4">
          <p>
            Already have an account?{" "}
            <Link href="/auth/sign-in" className="font-medium">
              Sign In
            </Link>
          </p>
          <Link href="/">
            <Button variant="outline" className="w-full ">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

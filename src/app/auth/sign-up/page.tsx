"use client";

import { SignUpForm } from "@/app/auth/_components/sign-up-form";
import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Link from "next/link";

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
          <p className="text-muted-foreground">Create your new account</p>
        </div>

        {/* Sign Up Form Card */}
        <div className="border rounded-lg p-6 mb-6">
          {/* Role Selection Dropdown - Inside the card */}
          <div className="mb-6">
            <label className="text-sm font-medium mb-2 block">
              Select Role
            </label>
            <Select
              value={role}
              onValueChange={(value: string) =>
                setRole(value as "user" | "admin")
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Choose a role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="user">User</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Sign Up Form */}
          <SignUpForm role={role} />
        </div>

        {/* Footer */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/auth/sign-in"
              className="font-medium text-foreground hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

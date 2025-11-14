"use client";

import { SignUpForm } from "@/app/auth/_components/sign-up-form";
import Link from "next/link";
import { useState } from "react";

export default function SignUp() {
  const [role, setRole] = useState<"user" | "admin">("user");

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-900 to-slate-800 p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Sign Up</h1>
          <p className="text-slate-400">Create your new account</p>
        </div>

        {/* Role Tabs */}
        <div className="flex gap-2 mb-8 bg-slate-800/50 p-1 rounded-lg border border-slate-700">
          <button
            onClick={() => setRole("user")}
            className={`flex-1 py-2 px-4 rounded-md font-medium transition-all ${
              role === "user"
                ? "bg-blue-600 text-white shadow-lg"
                : "text-slate-400 hover:text-slate-300"
            }`}
          >
            User
          </button>
          <button
            onClick={() => setRole("admin")}
            className={`flex-1 py-2 px-4 rounded-md font-medium transition-all ${
              role === "admin"
                ? "bg-blue-600 text-white shadow-lg"
                : "text-slate-400 hover:text-slate-300"
            }`}
          >
            Admin
          </button>
        </div>

        {/* Sign Up Form */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 mb-6">
          <SignUpForm role={role} />
        </div>

        {/* Footer */}
        <div className="text-center space-y-4">
          <p className="text-slate-400">
            Already have an account?{" "}
            <Link
              href="/auth/sign-in"
              className="text-blue-400 hover:text-blue-300 font-medium"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

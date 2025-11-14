"use client";

import Link from "next/link";
import { SignInForm } from "@/app/auth/_components/sign-in-form";

export default function SignIn() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Sign In</h1>
          <p className="text-muted-foreground">Access your account</p>
        </div>

        {/* Sign In Form */}
        <div className="border rounded-lg p-6 mb-6">
          <SignInForm />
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

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import SignInForm from "@/components/auth/sign-in-form";
import { BotMessageSquare } from "lucide-react";
import { toast } from "sonner";

export default function Home() {
  const router = useRouter();
  const [isSignUp, setIsSignUp] = useState(false);

  const handleSignUp = async (
    email: string,
    password: string,
    name?: string,
  ) => {
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        console.error("Registration failed:", data);
        toast.error(data.message || "Registration failed.");
        return;
      }

      // Store user token
      localStorage.setItem("user", JSON.stringify(data.user));

      toast.success("Registration successful!");
      router.push("/chat");
    } catch (error) {
      console.error("Error during registration:", error);
      toast.error("An error occurred while signing up.");
    }
  };

  const handleSignIn = async (email: string, password: string) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        console.error("Login failed:", data);
        toast.error(data.message || "Login failed.");
        return;
      }

      // Store user token
      localStorage.setItem("user", JSON.stringify(data.user));

      toast.success("Login successful!");
      router.push("/chat");
    } catch (error) {
      console.error("Error during login:", error);
      toast.error("An error occurred while signing in.");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-(--color-surface) to-(--color-background) flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <BotMessageSquare
            className="mx-auto mb-2 text-(--color-primary) animate-bounce"
            size={64}
          />
          <h1 className="text-4xl font-bold text-(--color-primary) mb-2">
            Chatty
          </h1>
          <p className="text-(--color-text-secondary)">
            Connect with friends in real-time
          </p>
        </div>

        <SignInForm
          isSignUp={isSignUp}
          onSubmit={isSignUp ? handleSignUp : handleSignIn}
          onToggle={() => setIsSignUp(!isSignUp)}
        />
      </div>
    </div>
  );
}

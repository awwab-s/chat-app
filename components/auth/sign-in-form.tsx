"use client";

import type React from "react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

interface SignInFormProps {
  isSignUp: boolean;
  onSubmit: (email: string, password: string, name?: string) => Promise<void>;
  onToggle: () => void;
}

export default function SignInForm({
  isSignUp,
  onSubmit,
  onToggle,
}: SignInFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await onSubmit(email, password, name);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="bg-(--color-background) rounded-lg p-6 shadow-sm border border-(--color-border)">
        {isSignUp && (
          <div className="mb-4">
            <label className="block text-sm font-medium text-(--color-text-primary) mb-2">
              Full Name
            </label>
            <Input
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required={isSignUp}
              disabled={loading}
              className="w-full border border-(--color-border) text-sm rounded-lg focus-visible:ring-(--color-ring) focus-visible:ring-1 focus-visible:border-(--color-ring) placeholder:text-sm"
            />
          </div>
        )}

        <div className="mb-4">
          <label className="block text-sm font-medium text-(--color-text-primary) mb-2">
            Email
          </label>
          <Input
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
            className="w-full border border-(--color-border) text-sm rounded-lg focus-visible:ring-(--color-ring) focus-visible:ring-1 focus-visible:border-(--color-ring) placeholder:text-sm"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-(--color-text-primary) mb-2">
            Password
          </label>
          <Input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            disabled={loading}
            className="w-full border border-(--color-border) text-sm rounded-lg focus-visible:ring-(--color-ring) focus-visible:ring-1 focus-visible:border-(--color-ring) placeholder:text-sm"
          />
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-(--color-primary) hover:bg-(--color-primary-dark) hover:scale-102 text-white font-medium py-2 rounded-lg transition-all duration-200 ease-in-out cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin h-6 w-6 mr-1" />
              {isSignUp ? "Signing Up..." : "Signing In..."}
            </>
          ) : isSignUp ? (
            "Sign Up"
          ) : (
            "Sign In"
          )}
        </Button>
      </div>

      <div className="text-center">
        <p className="text-(--color-text-secondary) text-sm">
          {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
          <button
            type="button"
            onClick={onToggle}
            className="text-(--color-primary) hover:text-(--color-primary-dark) font-medium cursor-pointer"
          >
            {isSignUp ? "Sign In" : "Sign Up"}
          </button>
        </p>
      </div>
    </form>
  );
}

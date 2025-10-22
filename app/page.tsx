"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import SignInForm from "@/components/auth/sign-in-form"
import { BotMessageSquare } from 'lucide-react';

export default function Home() {
  const router = useRouter()
  const [isSignUp, setIsSignUp] = useState(false)

  const handleSignIn = (email: string, password: string) => {
    // Hardcoded login for demo
    if (email && password) {
      localStorage.setItem("user", JSON.stringify({ email, id: "1" }))
      router.push("/chat")
    }
  }

  const handleSignUp = (email: string, password: string, name: string) => {
    // Hardcoded signup for demo
    if (email && password && name) {
      localStorage.setItem("user", JSON.stringify({ email, name, id: "1" }))
      router.push("/chat")
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-(--color-surface) to-(--color-background) flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <BotMessageSquare className="mx-auto mb-2 text-(--color-primary) animate-bounce" size={64} />
          <h1 className="text-4xl font-bold text-(--color-primary) mb-2">Chatty</h1>
          <p className="text-(--color-text-secondary)">Connect with friends in real-time</p>
        </div>

        <SignInForm
          isSignUp={isSignUp}
          onSubmit={isSignUp ? handleSignUp : handleSignIn}
          onToggle={() => setIsSignUp(!isSignUp)}
        />
      </div>
    </div>
  )
}

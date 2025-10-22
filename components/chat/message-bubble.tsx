"use client"

import type { Message } from "@/lib/mock-data"
import { Play } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

interface MessageBubbleProps {
  message: Message
  isOwn: boolean
  senderName: string
}

export default function MessageBubble({ message, isOwn, senderName }: MessageBubbleProps) {
  const [isPlaying, setIsPlaying] = useState(false)

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const handlePlayVoice = () => {
    setIsPlaying(!isPlaying)
    setTimeout(() => setIsPlaying(false), 3000)
  }

  return (
    <div className={`flex ${isOwn ? "justify-end" : "justify-start"} px-2 md:px-4`}>
      <div
        className={cn(
          "px-3 md:px-4 py-2 md:py-2.5 rounded-2xl break-words",
          isOwn
            ? "bg-[var(--color-primary)] text-white max-w-xs sm:max-w-sm md:max-w-md"
            : "bg-[var(--color-surface-secondary)] text-[var(--color-text-primary)] max-w-xs sm:max-w-sm md:max-w-md",
        )}
        style={{
          clipPath: isOwn
            ? "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 100%)"
            : "polygon(8px 0, 100% 0, 100% 100%, 8px 100%, 0 calc(100% - 8px), 0 0)",
        }}
      >
        {message.type === "text" && <p className="break-words text-sm md:text-base">{message.text}</p>}

        {message.type === "image" && (
          <div className="space-y-1 md:space-y-2">
            <img
              src={message.text || "/placeholder.svg"}
              alt="Shared image"
              className="rounded-lg max-w-full h-auto object-cover"
            />
            {message.caption && <p className="text-xs md:text-sm break-words">{message.caption}</p>}
          </div>
        )}

        {message.type === "voice" && (
          <div className="space-y-1 md:space-y-2">
            <div className="flex items-center gap-1 md:gap-2">
              <button
                onClick={handlePlayVoice}
                className="p-1 md:p-2 hover:opacity-80 cursor-pointer transition-opacity"
              >
                <Play size={14} fill="currentColor" />
              </button>
              <div className="flex gap-0.5 md:gap-1">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      "w-0.5 md:w-1 rounded-full transition-all",
                      isPlaying ? "h-3 md:h-4 bg-current" : "h-1.5 md:h-2 bg-current opacity-50",
                    )}
                  />
                ))}
              </div>
              <span className="text-xs ml-1 md:ml-2">0:03</span>
            </div>
            {message.caption && <p className="text-xs break-words">{message.caption}</p>}
          </div>
        )}

        <p className={`text-xs mt-1 ${isOwn ? "text-blue-100" : "text-[var(--color-text-tertiary)]"}`}>
          {formatTime(message.timestamp)}
        </p>
      </div>
    </div>
  )
}

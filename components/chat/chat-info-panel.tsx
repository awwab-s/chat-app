"use client"

import type { User } from "@/lib/mock-data"
import { MessageSquare, ImageIcon, Mic, ChevronLeft } from "lucide-react"

interface ChatInfoPanelProps {
  user: User
  messageCount: number
  mediaCount: number
  voiceCount: number
  onClose?: () => void
}

export default function ChatInfoPanel({ user, messageCount, mediaCount, voiceCount, onClose }: ChatInfoPanelProps) {
  const accountSinceDate = new Date(2023, 0, 15).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="w-full md:w-48 lg:w-64 xl:w-80 2xl:w-96 bg-[var(--color-surface)] border-l border-[var(--color-border)] flex flex-col h-screen overflow-y-auto transition-all duration-300">
      <div className="p-4 border-b border-[var(--color-border)] flex items-center justify-between">
        <div className="flex items-center gap-2">
          {onClose && (
            <button
              onClick={onClose}
              className="p-2 hover:bg-[var(--color-surface-secondary)] rounded-lg transition-colors cursor-pointer lg:hidden"
            >
              <ChevronLeft size={20} className="text-[var(--color-text-secondary)]" />
            </button>
          )}
          <h3 className="font-semibold text-[var(--color-text-primary)]">Chat Info</h3>
        </div>
      </div>

      {/* Profile Section */}
      <div className="p-6 border-b border-[var(--color-border)] text-center">
        <img
          src={user.avatar || "/placeholder.svg"}
          alt={user.name}
          className="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-4 border-[var(--color-primary)]"
        />
        <h2 className="text-lg font-bold text-[var(--color-text-primary)] mb-1">{user.name}</h2>
        <p className="text-sm text-[var(--color-text-tertiary)] mb-3">{user.isOnline ? "Online" : "Offline"}</p>
        <p className="text-sm text-[var(--color-text-primary)]">{user.bio}</p>
      </div>

      {/* Stats Section */}
      <div className="p-6 border-b border-[var(--color-border)]">
        <h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-4">Chat Statistics</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-[var(--color-background)] rounded-lg">
            <MessageSquare size={20} className="text-[var(--color-primary)]" />
            <div>
              <p className="text-xs text-[var(--color-text-tertiary)]">Messages</p>
              <p className="font-semibold text-[var(--color-text-primary)]">{messageCount}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-[var(--color-background)] rounded-lg">
            <ImageIcon size={20} className="text-[var(--color-primary)]" />
            <div>
              <p className="text-xs text-[var(--color-text-tertiary)]">Media Shared</p>
              <p className="font-semibold text-[var(--color-text-primary)]">{mediaCount}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-[var(--color-background)] rounded-lg">
            <Mic size={20} className="text-[var(--color-primary)]" />
            <div>
              <p className="text-xs text-[var(--color-text-tertiary)]">Voice Messages</p>
              <p className="font-semibold text-[var(--color-text-primary)]">{voiceCount}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 border-b border-[var(--color-border)]">
        <h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-2">Account Since</h3>
        <p className="text-sm text-[var(--color-text-primary)]">{accountSinceDate}</p>
      </div>
    </div>
  )
}

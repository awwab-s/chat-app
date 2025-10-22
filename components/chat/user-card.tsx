"use client"

import type { User } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

interface UserCardProps {
  user: User
  isSelected: boolean
  onClick: () => void
}

export default function UserCard({ user, isSelected, onClick }: UserCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full p-4 border-b border-[var(--color-border)] transition-colors text-left cursor-pointer",
        isSelected ? "bg-[var(--color-primary)] bg-opacity-10" : "hover:bg-[var(--color-surface-secondary)]",
      )}
    >
      <div className="flex items-center gap-3">
        <div className="relative">
          <img
            src={user.avatar || "/placeholder.svg"}
            alt={user.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div
            className={cn(
              "absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[var(--color-background)]",
              user.isOnline ? "bg-green-500" : "bg-[var(--color-text-tertiary)]",
            )}
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-[var(--color-text-primary)] truncate">{user.name}</h3>
          <p className="text-sm text-[var(--color-text-tertiary)] truncate">{user.isOnline ? "Online" : "Offline"}</p>
        </div>
        {user.unreadCount > 0 && (
          <div className="bg-[var(--color-accent)] text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
            {user.unreadCount}
          </div>
        )}
      </div>
    </button>
  )
}

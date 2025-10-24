"use client";

import type { User } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface ChatItemProps {
  user: User;
  isSelected: boolean;
  onClick: () => void;
}

export default function ChatItem({ user, isSelected, onClick }: ChatItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full p-4 border-b border-[var(--color-border)] transition-colors text-left cursor-pointer",
        isSelected
          ? "bg-[var(--color-primary)] transition-colors duration-200 ease-in-out"
          : "hover:bg-[var(--color-surface-secondary)]"
      )}
    >
      <div className="flex items-center gap-3">
        <div className="relative">
          <img
            src={user.avatar || "/placeholder.svg"}
            alt={user.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <Badge
            className={cn(
              "absolute bottom-0 right-0 w-3 h-3 rounded-full border border-[var(--color-background)] p-0",
              user.isOnline ? "bg-green-500" : "bg-[var(--color-text-tertiary)]"
            )}
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm text-(--color-text-primary) truncate">
            {user.name}
          </h3>
          <p
            className={cn(
              "text-sm",
              user.isOnline ? "text-green-500" : "text-(--color-text-tertiary)"
            )}
          >
            {user.isOnline ? "Online" : "Offline"}
          </p>
        </div>
        {user.unreadCount > 0 && (
          <Badge className="bg-(--color-accent) text-white text-xs font-bold rounded-full w-6 h-6">
            {user.unreadCount}
          </Badge>
        )}
      </div>
    </button>
  );
}

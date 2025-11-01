"use client";

import type { User } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface ChatItemProps {
  chat: {
    _id: string;
    name: string | undefined;
    avatar: string;
    isOnline: boolean;
    lastMessage: {
      text: string;
      createdAt: string;
    } | undefined;
    unreadCount: number;
  };
  isSelected: boolean;
  onClick: () => void;
}

export default function ChatItem({ chat, isSelected, onClick }: ChatItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full p-4 border-b border-(--color-border) transition-colors text-left cursor-pointer",
        isSelected
          ? "bg-(--color-primary) transition-colors duration-200 ease-in-out"
          : "hover:bg-(--color-surface-tertiary)"
      )}
    >
      <div className="flex items-center gap-3">
        <div className="relative">
          <img
            src={chat.avatar || "/placeholder.svg"}
            alt={chat.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <Badge
            className={cn(
              "absolute bottom-0 right-0 w-3 h-3 rounded-full border border-(--color-background) p-0",
              chat.isOnline ? "bg-green-500" : "bg-(--color-text-tertiary)"
            )}
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-base text-(--color-text-primary) truncate">
            {chat.name}
          </h3>
          <p
            className={cn(
              "text-sm",
              chat.isOnline ? "text-green-500" : "text-(--color-text-tertiary)"
            )}
          >
            {chat.isOnline ? "Online" : "Offline"}
          </p>
        </div>
        {chat.unreadCount! > 0 && (
          <Badge className={cn("text-xs font-bold rounded-full w-6 h-6 mr-1", isSelected ? "bg-(--color-surface) text-(--color-accent)" : "bg-(--color-accent) text-white")}>
            {chat.unreadCount}
          </Badge>
        )}
      </div>
    </button>
  );
}

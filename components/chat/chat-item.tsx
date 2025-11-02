"use client";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UserType, ChatType } from "@/types/index";

interface ChatItemProps {
  chat: ChatType;
  user: UserType;
  isSelected: boolean;
  onClick: () => void;
}

export default function ChatItem({ chat, user, isSelected, onClick }: ChatItemProps) {
  const chatUser =
    chat.type === "direct"
      ? chat.users.find((u) => u._id !== user._id)
      : null;

  const name = chat.type === "group" ? chat.groupName : chatUser?.name;
  const avatar =
    chat.type === "group"
      ? "/group-placeholder.png"
      : chatUser?.avatar || "/default-avatar.png";
  const isOnline = chatUser?.status === "online";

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
          <Avatar className="w-12 h-12">
            <AvatarImage
              src={avatar}
              alt={name}
            />
            <AvatarFallback className="text-xl">
              {name ? name[0] : "?"}
            </AvatarFallback>
          </Avatar>
          <Badge
            className={cn(
              "absolute bottom-0 right-0 w-3 h-3 rounded-full border border-(--color-background) p-0",
              isOnline ? "bg-green-500" : "bg-(--color-text-tertiary)"
            )}
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-base text-(--color-text-primary) truncate">
            {name}
          </h3>
          <p
            className={cn(
              "text-sm",
              isOnline ? "text-green-500" : "text-(--color-text-tertiary)"
            )}
          >
            {isOnline ? "Online" : "Offline"}
          </p>
        </div>
        {/* {chat.unreadCount! > 0 && ( */}
          <Badge
            className={cn(
              "text-xs font-bold rounded-full w-6 h-6 mr-1",
              isSelected
                ? "bg-(--color-surface) text-(--color-accent)"
                : "bg-(--color-accent) text-white"
            )}
          >
            2
            {/* {chat.unreadCount} */}
          </Badge>
        {/* )} */}
      </div>
    </button>
  );
}

"use client";

import type { User } from "@/lib/mock-data";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  MessageSquareText,
  ImageIcon,
  Mic,
  ChevronRight,
  ChevronLeft,
  ArrowLeft,
  Scroll,
} from "lucide-react";

interface ChatInfoPanelProps {
  user: User;
  messageCount: number;
  mediaCount: number;
  voiceCount: number;
  onClose?: () => void;
}

export default function ChatInfoPanel({
  user,
  messageCount,
  mediaCount,
  voiceCount,
  onClose,
}: ChatInfoPanelProps) {
  const accountSinceDate = new Date(2023, 0, 15).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="w-full lg:w-64 xl:w-80 2xl:w-96 bg-[var(--color-surface)] border-l border-(--color-border) flex flex-col h-screen overflow-y-auto">
      {/* Header */}
      <div className="px-2 py-3 lg:p-4 border-b border-(--color-border) flex items-center justify-between">
        <div className="flex items-center gap-2">
          {onClose && (
            <button
              onClick={onClose}
              className="p-2 hover:bg-(--color-surface-secondary) rounded-lg transition-colors cursor-pointer lg:hidden"
            >
              <ArrowLeft size={20} className="text-(--color-text-secondary)" />
            </button>
          )}
          <h3 className="font-semibold text-(--color-text-primary)">
            Chat Info
          </h3>
        </div>
      </div>

      {/* Profile Section */}
      <ScrollArea className="overflow-y-auto">
        <div className="p-6 border-b border-(--color-border) text-center">
          <img
            src={user.avatar || "/placeholder.svg"}
            alt={user.name}
            className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-(--color-primary)"
          />
          <h2 className="text-lg font-bold text-(--color-text-primary) mb-3">
            {user.name}
          </h2>
          {/* <p className="text-sm text-(--color-text-tertiary) mb-3">
            {user.isOnline ? "Online" : "Offline"}
          </p> */}
          <p className="text-sm text-(--color-text-primary)">{user.bio}</p>
        </div>

        {/* Stats Section */}
        <div className="p-6 border-b border-(--color-border)">
          <h3 className="text-sm font-semibold text-(--color-text-primary) mb-4">
            Chat Statistics
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-(--color-background) rounded-lg">
              <MessageSquareText
                size={20}
                className="text-(--color-primary)"
              />
              <div>
                <p className="text-xs text-(--color-text-tertiary)">
                  Messages
                </p>
                <p className="font-semibold text-(--color-text-primary)">
                  {messageCount}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-(--color-background) rounded-lg">
              <ImageIcon size={20} className="text-(--color-primary)" />
              <div>
                <p className="text-xs text-(--color-text-tertiary)">
                  Media Shared
                </p>
                <p className="font-semibold text-(--color-text-primary)">
                  {mediaCount}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-(--color-background) rounded-lg">
              <Mic size={20} className="text-(--color-primary)" />
              <div>
                <p className="text-xs text-(--color-text-tertiary)">
                  Voice Messages
                </p>
                <p className="font-semibold text-(--color-text-primary)">
                  {voiceCount}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Account Date */}
        <div className="p-6 border-b border-(--color-border)">
          <h3 className="text-sm font-semibold text-(--color-text-primary) mb-2">
            Account Since
          </h3>
          <p className="text-xs text-(--color-text-secondary)">
            {accountSinceDate}
          </p>
        </div>
      </ScrollArea>
    </div>
  );
}

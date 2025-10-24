"use client";

import { useState, useRef, useEffect } from "react";
import {
  SendHorizontal,
  Mic,
  ImageIcon,
  ArrowLeft,
  ChevronLeft,
  Video,
  MessageSquareMore,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import MessageBubble from "./message-bubble";
import { MOCK_USERS, MOCK_MESSAGES } from "@/lib/mock-data";
import { cx } from "class-variance-authority";
import { cn } from "@/lib/utils";

interface ChatWindowProps {
  chatId: string;
  user: any;
  onBack?: () => void;
  showInfoPanel?: boolean;
  onToggleInfoPanel?: () => void;
}

export default function ChatWindow({
  chatId,
  user,
  onBack,
  showInfoPanel = true,
  onToggleInfoPanel,
}: ChatWindowProps) {
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const selectedUser = MOCK_USERS.find((u) => u.id === chatId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      const newMessage = {
        id: String(messages.length + 1),
        senderId: "1",
        text: inputValue,
        timestamp: new Date(),
        type: "text" as const,
      };
      setMessages([...messages, newMessage]);
      setInputValue("");
    }
  };

  const groupMessagesByTime = () => {
    const groups: { timestamp: Date; messages: typeof messages }[] = [];

    messages.forEach((message) => {
      const messageHour = new Date(message.timestamp).setMinutes(0, 0, 0);
      const lastGroup = groups[groups.length - 1];

      if (
        lastGroup &&
        new Date(lastGroup.timestamp).getTime() === messageHour
      ) {
        lastGroup.messages.push(message);
      } else {
        groups.push({
          timestamp: new Date(messageHour),
          messages: [message],
        });
      }
    });

    return groups;
  };

  const messageGroups = groupMessagesByTime();

  if (!selectedUser) return null;

  return (
    <div className="w-full flex-1 flex flex-col h-screen bg-(--color-background) overflow-x-hidden">
      {/* Chat Header */}
      <div className="px-2 py-3 md:p-4 md: border-b border-(--color-border) bg-(--color-surface) flex items-center justify-between">
        <div className="flex items-center">
          {onBack && (
            <button
              onClick={onBack}
              className="md:hidden p-2 hover:bg-(--color-surface-secondary) rounded-lg transition-colors duration-300 ease-in-out cursor-pointer"
            >
              <ArrowLeft size={20} className="text-(--color-text-secondary)" />
            </button>
          )}
          <img
            src={selectedUser.avatar || "/placeholder.svg"}
            alt={selectedUser.name}
            className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover ml-1"
          />
          <div className="min-w-0 ml-3 md:ml-4">
            <h2 className="font-semibold text-sm md:text-base text-(--color-text-primary) truncate">
              {selectedUser.name}
            </h2>
            <p
              className={cn(
                "text-xs md:text-sm",
                selectedUser.isOnline
                  ? "text-green-500"
                  : "text-(--color-text-tertiary)"
              )}
            >
              {selectedUser.isOnline ? "Online" : "Offline"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 md:gap-2">
          <button
            className="p-2 hover:bg-(--color-surface-secondary) rounded-lg transition-colors duration-300 ease-in-out cursor-pointer"
            title="Start video call"
          >
            <Video size={20} className="text-[var(--color-primary)]" />
          </button>

          {onToggleInfoPanel && (
            <button
              onClick={onToggleInfoPanel}
              className="p-2 hover:bg-(--color-surface-secondary) rounded-lg transition-colors duration-300 ease-in-out cursor-pointer"
              title={showInfoPanel ? "Hide info" : "Show info"}
            >
              <ChevronLeft
                size={20}
                className={`text-(--color-text-secondary) transition-transform duration-300 ease-in-out ${
                  showInfoPanel ? "rotate-180" : ""
                }`}
              />
            </button>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center space-y-2">
              <MessageSquareMore className="text-(--color-primary) mx-auto w-12 h-12 xl:w-16 xl:h-16" />
              <h3 className="text-lg xl:text-xl font-semibold text-(--color-text-primary)">
                No messages yet
              </h3>
              <p className="text-sm xl:text-base text-(--color-text-secondary)">
                Start a conversation with {selectedUser.name}
              </p>
            </div>
          </div>
        ) : (
          messageGroups.map((group, groupIndex) => (
            <div key={groupIndex} className="space-y-1 md:space-y-2">
              <div className="flex items-center gap-2 md:gap-3 my-4">
                <div className="flex-1 h-px bg-(--color-border)" />
                <span className="text-xs text-(--color-text-tertiary)">
                  {group.timestamp.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
                <div className="flex-1 h-px bg-(--color-border)" />
              </div>

              {group.messages.map((message) => (
                <MessageBubble
                  key={message.id}
                  message={message}
                  isOwn={message.senderId === "1"}
                  senderName={
                    message.senderId === "1" ? "You" : selectedUser.name
                  }
                />
              ))}
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 md:p-4 border-t border-(--color-border) bg-(--color-surface)">
        <div className="flex gap-3">
          <button className="p-2 hover:bg-(--color-surface-secondary) rounded-lg transition-colors duration-300 ease-in-out cursor-pointer">
            <ImageIcon size={20} className="text-(--color-primary)" />
          </button>
          <button className="p-2 hover:bg-(--color-surface-secondary) rounded-lg transition-colors duration-300 ease-in-out cursor-pointer">
            <Mic size={20} className="text-(--color-primary)" />
          </button>
          <Input
            type="text"
            placeholder="Type a message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            className="w-full bg-(--color-background) border border-(--color-border) rounded-3xl focus-visible:ring-[var(--color-ring)] focus-visible:ring-1 focus-visible:border-[var(--color-ring)] text-sm text-(--color-text-primary) placeholder-(--color-text-tertiary)"
          />
          <button
            onClick={handleSendMessage}
            className="p-2 bg-(--color-primary) hover:bg-(--color-primary-dark) hover:scale-105 text-white rounded-lg transition-all duration-300 ease-in-out cursor-pointer"
          >
            <SendHorizontal size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

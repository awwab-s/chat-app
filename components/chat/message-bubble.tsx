"use client";

import type { Message } from "@/lib/mock-data";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
  senderName: string;
}

export default function MessageBubble({
  message,
  isOwn,
  senderName,
}: MessageBubbleProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handlePlayVoice = () => {
    setIsPlaying(!isPlaying);
    setTimeout(() => setIsPlaying(false), 3000);
  };

  return (
    <div className={`chat ${isOwn ? "chat-end" : "chat-start"}`}>
      {/* Chat bubble */}
      <div
        className={cn(
          "chat-bubble p-3 text-sm break-words",
          message.type === "image"
            ? [
                "max-w-[75%] sm:max-w-[70%] md:max-w-[60%] lg:max-w-[300px] xl:max-w-[400px]",
              ]
            : ["max-w-[75%] sm:max-w-[70%] md:max-w-[60%]"],
          isOwn
            ? "bg-(--color-primary) text-white rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl rounded-br-none"
            : "bg-(--color-surface-secondary) text-(--color-text-primary) rounded-tl-2xl rounded-tr-2xl rounded-bl-none rounded-br-2xl"
        )}
      >
        {/* Text message */}
        {message.type === "text" && (
          <p className="break-words">{message.text}</p>
        )}

        {/* Image message */}
        {message.type === "image" && (
          <div className="space-y-1 md:space-y-2">
            <img
              src={message.text || "/placeholder.svg"}
              alt="Shared image"
              className="rounded-lg object-contain w-full h-auto"
            />
            {message.caption && (
              <p className="break-words">{message.caption}</p>
            )}
          </div>
        )}

        {/* Voice message */}
        {message.type === "voice" && (
          <div className="space-y-1 md:space-y-2">
            <div className="flex items-center gap-1 md:gap-2">
              <button
                onClick={handlePlayVoice}
                className="p-1 md:p-2 hover:opacity-50 cursor-pointer transition-opacity duration-300 ease-in-out rounded-full bg-(--color-background)"
              >
                <Play size={14} fill="currentColor" />
              </button>
              <div className="flex gap-0.5 md:gap-1">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      "w-0.5 md:w-1 rounded-full transition-all",
                      isPlaying
                        ? "h-3 md:h-4 bg-current"
                        : "h-1.5 md:h-2 bg-current opacity-50"
                    )}
                  />
                ))}
              </div>
              <span className="text-xs ml-1 md:ml-2">0:03</span>
            </div>
            {/* {message.caption && (
              <p className="break-words">{message.caption}</p>
            )} */}
          </div>
        )}

        <p
          className={`text-xs mt-1 ${
            isOwn ? "text-gray-200" : "text-(--color-text-tertiary)"
          }`}
        >
          {formatTime(message.timestamp)}
        </p>
      </div>
    </div>
  );
}

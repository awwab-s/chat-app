"use client"

import { useState, useRef, useEffect } from "react"
import { Send, Mic, ImageIcon, ArrowLeft, ChevronLeft, Video } from "lucide-react"
import MessageBubble from "./message-bubble"
import { MOCK_USERS, MOCK_MESSAGES } from "@/lib/mock-data"

interface ChatWindowProps {
  chatId: string
  user: any
  onBack?: () => void
  showInfoPanel?: boolean
  onToggleInfoPanel?: () => void
}

export default function ChatWindow({ chatId, user, onBack, showInfoPanel = true, onToggleInfoPanel }: ChatWindowProps) {
  const [messages, setMessages] = useState(MOCK_MESSAGES)
  const [inputValue, setInputValue] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const selectedUser = MOCK_USERS.find((u) => u.id === chatId)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      const newMessage = {
        id: String(messages.length + 1),
        senderId: "1",
        text: inputValue,
        timestamp: new Date(),
        type: "text" as const,
      }
      setMessages([...messages, newMessage])
      setInputValue("")
    }
  }

  const groupMessagesByTime = () => {
    const groups: { timestamp: Date; messages: typeof messages }[] = []

    messages.forEach((message) => {
      const messageHour = new Date(message.timestamp).setMinutes(0, 0, 0)
      const lastGroup = groups[groups.length - 1]

      if (lastGroup && new Date(lastGroup.timestamp).getTime() === messageHour) {
        lastGroup.messages.push(message)
      } else {
        groups.push({
          timestamp: new Date(messageHour),
          messages: [message],
        })
      }
    })

    return groups
  }

  const messageGroups = groupMessagesByTime()

  if (!selectedUser) return null

  return (
    <div className="flex-1 flex flex-col h-screen bg-[var(--color-background)] overflow-x-hidden">
      {/* Chat Header */}
      <div className="p-3 md:p-4 border-b border-[var(--color-border)] bg-[var(--color-surface)] flex items-center justify-between">
        <div className="flex items-center gap-2 md:gap-3">
          {onBack && (
            <button
              onClick={onBack}
              className="md:hidden p-1.5 hover:bg-[var(--color-surface-secondary)] rounded-lg transition-colors cursor-pointer"
            >
              <ArrowLeft size={18} className="text-[var(--color-text-secondary)]" />
            </button>
          )}
          <img
            src={selectedUser.avatar || "/placeholder.svg"}
            alt={selectedUser.name}
            className="w-8 h-8 md:w-10 md:h-10 rounded-full object-cover"
          />
          <div className="min-w-0">
            <h2 className="font-semibold text-sm md:text-base text-[var(--color-text-primary)] truncate">
              {selectedUser.name}
            </h2>
            <p className="text-xs md:text-sm text-[var(--color-text-tertiary)]">
              {selectedUser.isOnline ? "Online" : "Offline"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 md:gap-2">
          <button
            className="p-1.5 md:p-2 hover:bg-[var(--color-surface-secondary)] rounded-lg transition-colors cursor-pointer"
            title="Start video call"
          >
            <Video size={18} className="text-[var(--color-primary)]" />
          </button>

          {onToggleInfoPanel && (
            <button
              onClick={onToggleInfoPanel}
              className="p-1.5 md:p-2 hover:bg-[var(--color-surface-secondary)] rounded-lg transition-colors cursor-pointer"
              title={showInfoPanel ? "Hide info" : "Show info"}
            >
              <ChevronLeft
                size={18}
                className={`text-[var(--color-text-secondary)] transition-transform ${showInfoPanel ? "rotate-180" : ""}`}
              />
            </button>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-2 md:p-4 space-y-2 md:space-y-4">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center space-y-2 md:space-y-4">
              <div className="text-4xl md:text-6xl animate-bounce-vertical">💬</div>
              <h3 className="text-base md:text-lg font-semibold text-[var(--color-text-primary)]">No messages yet</h3>
              <p className="text-xs md:text-sm text-[var(--color-text-secondary)]">
                Start a conversation with {selectedUser.name}
              </p>
            </div>
          </div>
        ) : (
          messageGroups.map((group, groupIndex) => (
            <div key={groupIndex} className="space-y-1 md:space-y-2">
              <div className="flex items-center gap-2 md:gap-3 my-2 md:my-4">
                <div className="flex-1 h-px bg-[var(--color-border)]" />
                <span className="text-xs text-[var(--color-text-tertiary)]">
                  {group.timestamp.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
                <div className="flex-1 h-px bg-[var(--color-border)]" />
              </div>

              {group.messages.map((message) => (
                <MessageBubble
                  key={message.id}
                  message={message}
                  isOwn={message.senderId === "1"}
                  senderName={message.senderId === "1" ? "You" : selectedUser.name}
                />
              ))}
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-2 md:p-4 border-t border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="flex gap-1.5 md:gap-3">
          <button className="p-1.5 md:p-2 hover:bg-[var(--color-surface-secondary)] rounded-lg transition-colors cursor-pointer">
            <ImageIcon size={18} className="text-[var(--color-primary)]" />
          </button>
          <button className="p-1.5 md:p-2 hover:bg-[var(--color-surface-secondary)] rounded-lg transition-colors cursor-pointer">
            <Mic size={18} className="text-[var(--color-primary)]" />
          </button>
          <input
            type="text"
            placeholder="Type a message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            className="flex-1 px-3 md:px-4 py-1.5 md:py-2 bg-[var(--color-background)] border border-[var(--color-border)] rounded-3xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-xs md:text-sm text-[var(--color-text-primary)]"
          />
          <button
            onClick={handleSendMessage}
            className="p-1.5 md:p-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white rounded-lg transition-colors cursor-pointer"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

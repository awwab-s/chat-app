"use client"

import { useState } from "react"
import { Search, Settings } from "lucide-react"
import UserCard from "./user-card"
import { MOCK_USERS } from "@/lib/mock-data"

interface ChatSidebarProps {
  selectedChat: string
  onSelectChat: (id: string) => void
  onSettingsClick: () => void
  user: any
}

export default function ChatSidebar({ selectedChat, onSelectChat, onSettingsClick, user }: ChatSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredUsers = MOCK_USERS.filter((u) => u.name.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <div className="w-full md:w-80 bg-[var(--color-surface)] border-r border-[var(--color-border)] flex flex-col h-screen">
      {/* Header */}
      <div className="p-4 border-b border-[var(--color-border)]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[var(--color-primary)] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">💬</span>
            </div>
            <h1 className="text-2xl font-bold text-[var(--color-primary)]">Chatty</h1>
          </div>
          <div className="flex gap-2">
            <button
              onClick={onSettingsClick}
              className="p-2 hover:bg-[var(--color-surface-secondary)] rounded-lg transition-colors cursor-pointer"
              title="Settings"
            >
              <Settings
                size={20}
                className="text-[var(--color-text-secondary)] hover:animate-rotate-icon transition-transform"
              />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative flex gap-2">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-3 text-[var(--color-text-tertiary)]" />
            <input
              type="text"
              placeholder="Search people..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[var(--color-background)] border border-[var(--color-border)] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-[var(--color-text-primary)]"
            />
          </div>
          <button
            className="p-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white rounded-lg transition-colors cursor-pointer"
            title="Add new chat"
          >
            <span className="text-xl font-bold">+</span>
          </button>
        </div>
      </div>

      {/* Users List */}
      <div className="flex-1 overflow-y-auto">
        {filteredUsers.map((u) => (
          <UserCard key={u.id} user={u} isSelected={selectedChat === u.id} onClick={() => onSelectChat(u.id)} />
        ))}
      </div>

      <div className="p-4 border-t border-[var(--color-border)] flex items-center gap-3">
        <img src={user.avatar || "/placeholder.svg"} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-[var(--color-text-primary)] truncate">{user.name}</p>
        </div>
      </div>
    </div>
  )
}

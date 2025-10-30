"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
} from "@/components/ui/input-group";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Hand, Plus, Scroll, Search, Settings } from "lucide-react";
import ChatItem from "./chat-item";
import { MOCK_USERS } from "@/lib/mock-data";
import { BotMessageSquare } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface ChatSidebarProps {
  selectedChat: string;
  onSelectChat: (id: string) => void;
  user: any;
}

export default function ChatSidebar({
  selectedChat,
  onSelectChat,
  user,
}: ChatSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const filteredUsers = MOCK_USERS.filter((u) =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSettingsClick = () => {
    router.push("/settings");
  };

  return (
    <div className="w-full sm:w-64 lg:w-72 xl:w-80 shrink-0 bg-(--color-surface) border-r border-(--color-border) flex flex-col h-screen">
      {/* Header */}
      <div className="p-4 border-b border-(--color-border)">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <BotMessageSquare size={36} className="text-(--color-primary)" />
            <h1 className="text-2xl font-bold text-(--color-primary)">
              Chatty
            </h1>
          </div>
          <button
            onClick={handleSettingsClick}
            className="p-2 hover:bg-(--color-surface-secondary) rounded-lg transition-colors duration-300 ease-in-out cursor-pointer"
            title="Settings"
          >
            <Settings
              size={20}
              className="text-(--color-text-secondary) hover:rotate-90 duration-300 transition-transform"
            />
          </button>
        </div>

        {/* Search Bar */}
        <div className="flex gap-3">
          <div className="relative flex-1 flex items-center">
            <Search
              size={18}
              className="absolute left-3 text-(--color-text-tertiary) cursor-pointer hover:text-(--color-text-secondary) transition-colors duration-300 ease-in-out"
            />
            <Input
              type="text"
              placeholder="Search people..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 bg-(--color-background) border border-(--color-border) rounded-3xl text-sm text-(--color-text-primary) focus-visible:ring-(--color-ring) focus-visible:ring-1 focus-visible:border-(--color-ring)"
            />
            {/* <InputGroup className="bg-(--color-background) border border-(--color-border) rounded-2xl text-(--color-text-primary) placeholder-(--color-text-tertiary) focus-visible:ring-[var(--color-ring)] focus-visible:ring-1 focus-visible:border-[var(--color-ring)]">
              <InputGroupInput
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <InputGroupAddon>
                <Search className="text-(--color-text-tertiary) cursor-pointer hover:text-(--color-text-secondary) transition-colors duration-300 ease-in-out" />
              </InputGroupAddon>
            </InputGroup> */}
          </div>
          <button
            className="p-2 bg-(--color-primary) hover:bg-(--color-primary-dark) text-white rounded-lg transition-colors duration-300 ease-in-out cursor-pointer"
            title="Add new chat"
          >
            <Plus
              size={20}
              className="hover:rotate-90 duration-300 transition-transform"
            />
          </button>
        </div>
      </div>

      {/* Users List */}
      <ScrollArea className="flex-1 min-h-0 overflow-y-auto">
        {filteredUsers.map((u) => (
          <ChatItem
            key={u.id}
            user={u}
            isSelected={selectedChat === u.id}
            onClick={() => onSelectChat(u.id)}
          />
        ))}
      </ScrollArea>

      <div className="p-4 border-t border-(--color-border) flex items-center gap-4">
        <img
          src={user.avatar || "/professional-man.png"}
          alt={user.name || "User Avatar"}
          className="w-14 h-14 rounded-full object-cover bg-(--color-background)"
        />
        <div className="flex-1 min-w-0 ml-1">
          <p className="font-semibold text-lg text-(--color-text-primary) truncate">
            {user.name || "John Doe"}
          </p>
          <p className="text-sm text-green-500">
            {user.status || "Online"}
          </p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Plus, Search, Settings } from "lucide-react";
import ChatItem from "./chat-item";
import { UserType, ChatType } from "@/types/index";
import { BotMessageSquare } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import ChatDialogue from "./chat-dialogue";
import { Loader2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
// import { useDebounce } from "use-debounce";

interface ChatSidebarProps {
  selectedChat: string;
  onSelectChat: (id: string) => void;
  user: UserType;
}

export default function ChatSidebar({
  selectedChat,
  onSelectChat,
  user,
}: ChatSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showChatDialogue, setShowChatDialogue] = useState(false);
  const [chats, setChats] = useState<ChatType[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  // const [debouncedSearch] = useDebounce(searchQuery, 300);

  useEffect(() => {
    fetchChats();
  }, []);

  const fetchChats = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/chats");
      if (!res.ok) {
        throw new Error("Failed to fetch chats");
      }
      const data = await res.json();
      setChats(data.chats || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSettingsClick = () => {
    router.push("/settings");
  };

  const filteredChats = chats.filter((chat) => {
    const name =
      chat.type === "group"
        ? chat.groupName
        : chat.users.find((u) => u._id !== user._id)?.name;

    return name?.toLowerCase().includes(searchQuery.toLowerCase());
  });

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
          </div>
          <button
            onClick={() => setShowChatDialogue(true)}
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

      {/* Chat Dialogue */}
      <ChatDialogue
        open={showChatDialogue}
        onClose={() => setShowChatDialogue(false)}
        onChatCreated={fetchChats}
      />

      {/* Chat Uers List */}
      <ScrollArea className="flex-1 min-h-0 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center h-full py-10">
            <Loader2 className="w-6 h-6 text-(--color-primary) animate-spin" />
          </div>
        ) : filteredChats.length === 0 ? (
          <div className="flex items-center justify-center h-full py-10">
            <p className="text-sm text-(--color-text-tertiary)">
              No chats found.
            </p>
          </div>
        ) : (
          filteredChats.map((c) => (
            <ChatItem
              key={c._id}
              chat={c}
              user={user}
              isSelected={selectedChat === c._id}
              onClick={() => onSelectChat(c._id)}
            />
          ))
        )}
      </ScrollArea>

      {/* User Profile */}
      <div className="p-4 border-t border-(--color-border) flex items-center gap-4">
        <Avatar className="w-14 h-14">
          <AvatarImage src={user.avatar} alt={user.name} />
          <AvatarFallback className="text-xl">{user.name[0]}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0 ml-1">
          <p className="font-semibold text-lg text-(--color-text-primary) truncate">
            {user.name}
          </p>
          <p className="text-sm text-green-500">Online</p>
        </div>
      </div>
    </div>
  );
}

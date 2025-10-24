"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import ChatSidebar from "@/components/chat/chat-sidebar";
import ChatWindow from "@/components/chat/chat-window";
import ChatInfoPanel from "@/components/chat/chat-info-panel";
import SettingsPanel from "@/components/chat/settings-panel";
import { MOCK_USERS, MOCK_MESSAGES } from "@/lib/mock-data";
import { MessageSquareMore } from "lucide-react";

export default function ChatPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showInfoPanel, setShowInfoPanel] = useState(true);
  const [theme, setTheme] = useState("default");
  const [isMobile, setIsMobile] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);
  const [showInfoPanelMobile, setShowInfoPanelMobile] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      router.push("/");
    } else {
      setUser(JSON.parse(userData));
      const savedTheme = localStorage.getItem("theme") || "default";
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    }

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, [router]);

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/");
  };

  const selectedUser = selectedChat
    ? MOCK_USERS.find((u) => u.id === selectedChat)
    : null;
  const messageCount = MOCK_MESSAGES.length;
  const mediaCount = MOCK_MESSAGES.filter((m) => m.type === "image").length;
  const voiceCount = MOCK_MESSAGES.filter((m) => m.type === "voice").length;

  if (!user) return null;

  if (isMobile) {
    return (
      <div className="flex h-screen bg-(--color-background) overflow-x-hidden">
        {showSettings ? (
          <SettingsPanel
            user={user}
            theme={theme}
            onThemeChange={handleThemeChange}
            onClose={() => setShowSettings(false)}
            onLogout={handleLogout}
          />
        ) : showInfoPanelMobile && selectedChat ? (
          <ChatInfoPanel
            user={selectedUser!}
            messageCount={messageCount}
            mediaCount={mediaCount}
            voiceCount={voiceCount}
            onClose={() => setShowInfoPanelMobile(false)}
          />
        ) : selectedChat ? (
          <ChatWindow
            chatId={selectedChat}
            user={user}
            onBack={() => setSelectedChat(null)}
            showInfoPanel={false}
            onToggleInfoPanel={() => setShowInfoPanelMobile(true)}
          />
        ) : (
          <ChatSidebar
            selectedChat={selectedChat || ""}
            onSelectChat={setSelectedChat}
            onSettingsClick={() => setShowSettings(true)}
            user={user}
          />
        )}
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-(--color-background)">
      {showSettings ? (
        <SettingsPanel
          user={user}
          theme={theme}
          onThemeChange={handleThemeChange}
          onClose={() => setShowSettings(false)}
          onLogout={handleLogout}
        />
      ) : (
        <>
          <ChatSidebar
            selectedChat={selectedChat || ""}
            onSelectChat={setSelectedChat}
            onSettingsClick={() => setShowSettings(true)}
            user={user}
          />

          {selectedChat ? (
            <>
              {/* Chat Window */}
                <ChatWindow
                  chatId={selectedChat}
                  user={user}
                  showInfoPanel={showInfoPanel}
                  onToggleInfoPanel={() => setShowInfoPanel(!showInfoPanel)}
                />

              {/* Info Panel */}
              {selectedUser && showInfoPanel && (
                <ChatInfoPanel
                  user={selectedUser}
                  messageCount={messageCount}
                  mediaCount={mediaCount}
                  voiceCount={voiceCount}
                  onClose={() => setShowInfoPanel(false)}
                />
              )}
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center bg-(--color-background)">
              <div className="text-center space-y-4">
                <MessageSquareMore className="mx-auto mb-2 text-(--color-primary) w-20 h-20 lg:w-24 lg:h-24 animate-bounce" />
                <h2 className="text-2xl lg:text-3xl font-bold text-(--color-text-primary)">
                  Welcome to Chatty
                </h2>
                <p className="text-base lg:text-lg text-(--color-text-secondary)">
                  Select a conversation to start chatting
                </p>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

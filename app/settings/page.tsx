"use client";

import SettingsPanel from "@/components/settings/settings-panel";
import ThemePreview from "@/components/settings/theme-preview";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MOCK_USERS } from "@/lib/mock-data";

export default function ChatSettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [theme, setTheme] = useState("default");
  // const [showThemePreview, setShowThemePreview] = useState(false);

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
  }, []);

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/");
  };

  const handleClose = () => {
    router.back();
  };

  return (
    <div className="flex h-screen bg-(--color-background)">
      {/* Settings */}
      <div className="flex-1">
        <SettingsPanel
          user={user}
          theme={theme}
          onThemeChange={handleThemeChange}
          onClose={handleClose}
          onLogout={handleLogout}
        />
      </div>

      {/* Theme preview */}
      <div className="hidden sm:flex w-1/2">
        <ThemePreview theme={theme} />
      </div>
    </div>
  );
}

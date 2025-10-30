"use client";

import type React from "react";

import { useState } from "react";
import { ArrowLeft, Upload, Save, LogOut, ChevronRight } from "lucide-react";
import ThemeSelector from "./theme-selector";
import ThemePreview from "./theme-preview";
import { MOCK_USERS } from "@/lib/mock-data";

interface SettingsPanelProps {
  user: any;
  theme: string;
  onThemeChange: (theme: string) => void;
  onClose: () => void;
  onLogout: () => void;
}

export default function SettingsPanel({
  user,
  theme,
  onThemeChange,
  onClose,
  onLogout,
}: SettingsPanelProps) {
  const [name, setName] = useState(user?.name ?? "User");
  const [bio, setBio] = useState("Hey there! I am using Chatty 👋");
  const [profileImage, setProfileImage] = useState("/diverse-user-avatars.png");
  const [isSaved, setIsSaved] = useState(true);
  const [previewTheme, setPreviewTheme] = useState(theme);
  const [showPreview, setShowPreview] = useState(true);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setProfileImage(event.target?.result as string);
        setIsSaved(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNameChange = (newName: string) => {
    setName(newName);
    setIsSaved(false);
  };

  const handleBioChange = (newBio: string) => {
    setBio(newBio);
    setIsSaved(false);
  };

  const handleThemeChange = (newTheme: string) => {
    setPreviewTheme(newTheme);
    onThemeChange(newTheme);
    setIsSaved(false);
  };

  const handleSave = () => {
    localStorage.setItem(
      "userProfile",
      JSON.stringify({ name, bio, profileImage })
    );
    setIsSaved(true);
    onClose();
  };

  return (
    <div className="flex h-screen bg-[var(--color-background)]">
      {/* Settings Panel */}
      <div className="w-full md:w-96 bg-[var(--color-surface)] border-r border-[var(--color-border)] flex flex-col h-screen overflow-y-auto">
        {/* Header */}
        <div className="p-4 border-b border-[var(--color-border)] flex items-center gap-3">
          <button
            onClick={onClose}
            className="p-2 hover:bg-[var(--color-surface-secondary)] rounded-lg transition-colors cursor-pointer"
          >
            <ArrowLeft
              size={20}
              className="text-[var(--color-text-secondary)]"
            />
          </button>
          <h2 className="text-xl font-bold text-[var(--color-text-primary)]">
            Settings
          </h2>
        </div>

        {/* Profile Section */}
        <div className="p-6 border-b border-[var(--color-border)]">
          <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-4">
            Profile
          </h3>

          {/* Profile Picture */}
          <div className="mb-6">
            <div className="relative w-24 h-24 mx-auto mb-4">
              <img
                src={profileImage || "/placeholder.svg"}
                alt="Profile"
                className="w-full h-full rounded-full object-cover border-4 border-[var(--color-primary)]"
              />
              <label className="absolute bottom-0 right-0 bg-[var(--color-primary)] p-2 rounded-full cursor-pointer hover:bg-[var(--color-primary-dark)] transition-colors">
                <Upload size={16} className="text-white" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Name */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              className="w-full px-4 py-2 bg-[var(--color-background)] border border-[var(--color-border)] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-[var(--color-text-primary)]"
            />
          </div>

          {/* Bio */}
          <div>
            <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
              Bio
            </label>
            <textarea
              value={bio}
              onChange={(e) => handleBioChange(e.target.value)}
              className="w-full px-4 py-2 bg-[var(--color-background)] border border-[var(--color-border)] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] text-[var(--color-text-primary)] resize-none"
              rows={3}
            />
          </div>
        </div>

        {/* Theme Section */}
        <div className="p-6 border-b border-[var(--color-border)]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">
              Theme
            </h3>
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="md:hidden p-1 hover:bg-[var(--color-surface-secondary)] rounded transition-colors"
            >
              <ChevronRight
                size={18}
                className={`text-[var(--color-text-secondary)] transition-transform ${
                  showPreview ? "rotate-90" : ""
                }`}
              />
            </button>
          </div>
          <ThemeSelector
            currentTheme={previewTheme}
            onThemeChange={handleThemeChange}
          />
        </div>

        <div className="p-6 mt-auto space-y-3">
          <button
            onClick={handleSave}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white rounded-lg transition-colors font-medium cursor-pointer"
          >
            <Save size={18} />
            Save Changes
          </button>
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-medium cursor-pointer"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>

      {/* <div
        className={`hidden md:flex flex-1 items-center justify-center p-6 bg-[var(--color-background)] ${
          !showPreview ? "md:hidden" : ""
        }`}
      >
        <div className="w-full max-w-md">
          <ThemePreview theme={previewTheme} />
        </div>
      </div> */}
    </div>
  );
}

"use client"

import { cn } from "@/lib/utils"

interface ThemeSelectorProps {
  currentTheme: string
  onThemeChange: (theme: string) => void
  showPreview?: boolean
}

const THEMES = [
  { id: "default", name: "Purple", color: "#7c3aed" },
  { id: "ocean", name: "Ocean", color: "#0ea5e9" },
  { id: "forest", name: "Forest", color: "#059669" },
  { id: "sunset", name: "Sunset", color: "#f97316" },
  { id: "midnight", name: "Midnight", color: "#3b82f6" },
  { id: "rose", name: "Rose", color: "#e11d48" },
]

export default function ThemeSelector({ currentTheme, onThemeChange, showPreview = false }: ThemeSelectorProps) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {THEMES.map((theme) => (
        <button
          key={theme.id}
          onClick={() => onThemeChange(theme.id)}
          className={cn(
            "p-4 rounded-lg border-2 transition-all cursor-pointer",
            currentTheme === theme.id
              ? "border-[var(--color-primary)] bg-[var(--color-surface-secondary)]"
              : "border-[var(--color-border)] hover:border-[var(--color-primary)]",
          )}
        >
          <div className="w-8 h-8 rounded-full mx-auto mb-2" style={{ backgroundColor: theme.color }} />
          <p className="text-xs font-medium text-[var(--color-text-primary)]">{theme.name}</p>
        </button>
      ))}
    </div>
  )
}

"use client"

interface ThemePreviewProps {
  theme: string
}

export default function ThemePreview({ theme }: ThemePreviewProps) {
  return (
    <div
      className="flex-1 flex flex-col items-center justify-center bg-[var(--color-background)] rounded-lg border border-[var(--color-border)] p-6 space-y-4"
      data-theme={theme}
    >
      <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">Theme Preview</h3>

      <div className="w-full space-y-3">
        {/* Other person's message */}
        <div className="bg-[var(--color-surface-secondary)] p-3 rounded-2xl text-sm text-[var(--color-text-primary)] max-w-xs">
          Hey! How are you doing?
        </div>

        {/* Your message */}
        <div className="bg-[var(--color-primary)] p-3 rounded-2xl text-sm text-white ml-auto w-fit">
          I'm doing great! 😊
        </div>

        {/* Another message */}
        <div className="bg-[var(--color-surface-secondary)] p-3 rounded-2xl text-sm text-[var(--color-text-primary)] max-w-xs">
          That's awesome!
        </div>
      </div>

      {/* Input area preview */}
      <div className="w-full mt-6 pt-4 border-t border-[var(--color-border)]">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Type a message..."
            disabled
            className="flex-1 px-4 py-2 bg-[var(--color-background)] border border-[var(--color-border)] rounded-3xl text-[var(--color-text-primary)] text-sm"
          />
          <button className="p-2 bg-[var(--color-primary)] text-white rounded-lg text-sm font-medium cursor-pointer hover:opacity-90">
            Send
          </button>
        </div>
      </div>
    </div>
  )
}

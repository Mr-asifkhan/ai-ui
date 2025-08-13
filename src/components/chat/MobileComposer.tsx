import { useEffect, useRef } from 'react'
import { Button } from '../ui/Button'

type MobileComposerProps = {
  value: string
  onChange: (v: string) => void
  onSend: () => void
  disabled?: boolean
}

export function MobileComposer({ value, onChange, onSend, disabled }: MobileComposerProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = Math.min(el.scrollHeight, 160) + 'px' // ~4 lines cap
  }, [value])

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      if (!disabled) onSend()
    }
  }

  return (
    <div className="lg:hidden fixed inset-x-0 bottom-0 bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 p-3 pb-safe">
      <div className="max-w-7xl mx-auto flex items-end gap-2">
        <textarea
          ref={textareaRef}
          aria-label="Prompt"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message AI..."
          rows={1}
          className="focus-ring flex-1 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm resize-none leading-5"
        />
        <Button onClick={onSend} disabled={disabled}>{disabled ? '...' : 'Send'}</Button>
      </div>
      <p className="mt-1 text-[11px] text-gray-500">Press Enter to send • Shift+Enter for new line</p>
    </div>
  )
}


type Props = {
  role: 'user' | 'assistant'
  content: string
  showAvatar?: boolean
  typing?: boolean
  timestamp?: string
  animated?: boolean
}

export function ChatBubble({ role, content, showAvatar = true, typing = false, timestamp, animated = true }: Props) {
  const isUser = role === 'user'
  async function handleCopy() {
    try { await navigator.clipboard.writeText(content) } catch {}
  }
  return (
    <div className={`w-full flex ${isUser ? 'justify-end' : 'justify-start'} ${animated ? 'animate-fadeInUp' : ''}`}>
      <div className={`flex items-start gap-2 ${isUser ? 'flex-row-reverse' : ''}`}>
        {showAvatar && (
          <div className={`h-7 w-7 shrink-0 rounded-full grid place-items-center text-xs font-medium ${isUser ? 'bg-brand-600 text-white' : 'bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-200'}`} aria-hidden>
            {isUser ? 'U' : 'AI'}
          </div>
        )}
        <div className={`group max-w-[85vw] sm:max-w-[70ch] rounded-2xl px-3 py-2 text-sm border relative ${isUser ? 'bg-gradient-to-r from-brand-600 to-brand-500 text-white border-transparent' : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800'}`}>
          {!isUser && (
            <button aria-label="Copy message" onClick={handleCopy} className="hidden sm:inline-flex focus-ring absolute -top-3 -right-3 opacity-0 group-hover:opacity-100 transition-opacity rounded-md border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-2 py-1 text-xs">Copy</button>
          )}
          {typing ? (
            <div className="flex items-center gap-1 py-1">
              <span className={`dot ${isUser ? 'bg-white/80' : 'bg-gray-500'}`} />
              <span className={`dot ${isUser ? 'bg-white/80' : 'bg-gray-500'}`} style={{ animationDelay: '0.15s' }} />
              <span className={`dot ${isUser ? 'bg-white/80' : 'bg-gray-500'}`} style={{ animationDelay: '0.3s' }} />
            </div>
          ) : (
            <pre className="whitespace-pre-wrap font-sans leading-relaxed">{content}</pre>
          )}
          {(timestamp || !isUser) && (
            <div className="mt-1 flex items-center gap-3 text-[11px] text-white/80 dark:text-gray-500">
              {timestamp && <span className={`${isUser ? 'text-white/80' : 'text-gray-500'}`}>{timestamp}</span>}
              {!isUser && (
                <button className="sm:hidden underline underline-offset-2" onClick={handleCopy}>Copy</button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}


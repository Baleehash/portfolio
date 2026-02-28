import { useState, useRef, useEffect } from 'react'

const INITIAL_MESSAGE = {
  role: 'assistant',
  content:
    "Hey! I'm Iqbal's AI assistant. Ask me about his projects, tech stack, or experience — I'm here to help!",
}

export default function ChatBotUI() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([INITIAL_MESSAGE])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef(null)
  const inputRef = useRef(null)

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isLoading])

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const sendMessage = async () => {
    const text = input.trim()
    if (!text || isLoading) return

    const userMessage = { role: 'user', content: text }
    const updatedMessages = [...messages, userMessage]
    setMessages(updatedMessages)
    setInput('')
    setIsLoading(true)

    try {
      // Send full chat history (excluding the initial greeting)
      // so Gemini has conversation context
      const historyForAPI = updatedMessages
        .filter((m) => m !== INITIAL_MESSAGE)
        .map((m) => ({ role: m.role, content: m.content }))

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: historyForAPI }),
      })

      const data = await res.json()

      if (!res.ok) {
        // Use the server's error message (it's user-friendly for 429s)
        throw new Error(data.error || 'API request failed')
      }

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.message },
      ])
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: err.message || 'Sorry, I couldn\'t connect right now. Try emailing iqbalmaulana6069@gmail.com directly!',
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  // ── Collapsed: floating button ──
  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2.5 rounded-full
          bg-white/10 backdrop-blur-md border border-cyber-cyan/20
          text-cyber-cyan text-sm font-medium
          hover:bg-white/15 hover:border-cyber-cyan/40 hover:shadow-[0_0_20px_rgba(0,245,255,0.15)]
          transition-all duration-300 cursor-pointer select-none"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
        Ask AI Assistant
      </button>
    )
  }

  // ── Expanded: chat window ──
  return (
    <div className="w-[380px] h-[460px] flex flex-col rounded-2xl overflow-hidden
      bg-[rgba(10,10,20,0.75)] backdrop-blur-xl
      border border-cyber-cyan/15 shadow-[0_0_40px_rgba(0,245,255,0.08)]
      select-none"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5
        bg-[rgba(0,245,255,0.03)]"
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyber-green animate-pulse" />
          <span className="text-xs font-medium text-slate-300 tracking-wide">
            AI Assistant
          </span>
          <span className="text-[9px] text-slate-600 px-1.5 py-0.5 rounded bg-white/5 border border-white/5">
            Gemini
          </span>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="text-slate-500 hover:text-slate-300 transition-colors p-1 cursor-pointer"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-3 space-y-3"
        style={{ scrollbarWidth: 'none' }}
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] px-3 py-2 rounded-xl text-xs leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-cyber-cyan/15 text-cyan-100 border border-cyber-cyan/10 rounded-br-sm'
                  : 'bg-white/5 text-slate-300 border border-white/5 rounded-bl-sm'
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white/5 border border-white/5 rounded-xl rounded-bl-sm px-3 py-2.5 flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan/60 animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan/60 animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan/60 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="px-3 py-3 border-t border-white/5 bg-[rgba(0,245,255,0.02)]">
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about Iqbal's work..."
            disabled={isLoading}
            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2
              text-xs text-slate-200 placeholder-slate-600
              focus:outline-none focus:border-cyber-cyan/30 focus:ring-1 focus:ring-cyber-cyan/20
              disabled:opacity-50 transition-all"
          />
          <button
            onClick={sendMessage}
            disabled={isLoading || !input.trim()}
            className="px-3 py-2 rounded-lg bg-cyber-cyan/15 border border-cyber-cyan/20
              text-cyber-cyan text-xs font-medium
              hover:bg-cyber-cyan/25 disabled:opacity-30 disabled:cursor-not-allowed
              transition-all cursor-pointer"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

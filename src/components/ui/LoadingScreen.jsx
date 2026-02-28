import { useState, useEffect } from 'react'

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval)
          setTimeout(() => setVisible(false), 500)
          return 100
        }
        return p + Math.random() * 15 + 5
      })
    }, 150)
    return () => clearInterval(interval)
  }, [])

  if (!visible) return null

  return (
    <div
      className={`fixed inset-0 z-[100] bg-dark-900 flex flex-col items-center justify-center gap-6 transition-opacity duration-500 ${
        progress >= 100 ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="text-cyber-cyan text-sm tracking-[0.4em] uppercase font-medium text-glow-cyan">
        Initializing Node Ecosystem
      </div>
      <div className="w-64 h-0.5 bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-cyber-cyan rounded-full transition-all duration-200 shadow-[0_0_10px_rgba(0,245,255,0.5)]"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
      <div className="text-[11px] text-slate-600 font-mono">
        {Math.min(Math.round(progress), 100)}%
      </div>
    </div>
  )
}

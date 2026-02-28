import { useEffect, useState } from 'react'
import { SECTIONS } from '../../utils/constants'

export default function NavDots({ scrollRef }) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current != null) {
        const idx = Math.round(scrollRef.current * (SECTIONS.length - 1))
        setActive(idx)
      }
    }, 100)
    return () => clearInterval(interval)
  }, [scrollRef])

  const scrollToSection = (index) => {
    const totalScroll = document.documentElement.scrollHeight - window.innerHeight
    const targetScroll = (index / (SECTIONS.length - 1)) * totalScroll
    window.scrollTo({ top: targetScroll, behavior: 'smooth' })
  }

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4">
      {SECTIONS.map((section, i) => (
        <button
          key={section.id}
          onClick={() => scrollToSection(i)}
          className="group relative flex items-center justify-end bg-transparent border-none cursor-pointer p-0"
          aria-label={`Navigate to ${section.label}`}
        >
          {/* Label tooltip */}
          <span
            className={`
              absolute right-6 text-[10px] tracking-wider uppercase whitespace-nowrap
              transition-all duration-300 pointer-events-none
              ${i === active ? 'opacity-100 translate-x-0 text-cyber-cyan' : 'opacity-0 translate-x-2 text-slate-500 group-hover:opacity-70 group-hover:translate-x-0'}
            `}
          >
            {section.label}
          </span>
          {/* Dot */}
          <div
            className={`
              w-2.5 h-2.5 rounded-full transition-all duration-300
              ${i === active
                ? 'bg-cyber-cyan shadow-[0_0_8px_rgba(0,245,255,0.6)] scale-125'
                : 'bg-slate-700 hover:bg-slate-500'
              }
            `}
          />
        </button>
      ))}
    </div>
  )
}

export default function ScrollIndicator() {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none select-none">
      <div className="flex flex-col items-center gap-2 animate-pulse-slow">
        <span className="text-[10px] tracking-[0.3em] uppercase text-slate-500">
          Scroll to explore
        </span>
        <div className="w-5 h-8 rounded-full border border-slate-600 flex justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-cyber-cyan animate-bounce" />
        </div>
      </div>
    </div>
  )
}

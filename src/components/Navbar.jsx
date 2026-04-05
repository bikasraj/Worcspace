export default function Navbar() {
  return (
    <header className="flex items-center gap-4 px-6 h-14 bg-[#1E1B4B] text-white shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2.5 shrink-0">
        <div className="w-8 h-8 rounded-lg bg-indigo-400 flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="9" r="5" stroke="white" strokeWidth="2" />
            <path d="M9 4v2M9 12v2M4 9h2M12 9h2" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <span className="font-semibold text-base tracking-tight">Worcspace</span>
      </div>

      {/* Workspace selector */}
      <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/15 rounded-lg text-sm transition-colors">
        <span>Worcspace 1</span>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M3.5 5.25l3.5 3.5 3.5-3.5" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Search */}
      <div className="flex-1 flex justify-center">
        <div className="flex items-center gap-2.5 w-full max-w-md bg-white/10 hover:bg-white/15 transition-colors rounded-lg px-3.5 py-2 cursor-text">
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
            <circle cx="6.5" cy="6.5" r="4.5" stroke="white" strokeOpacity="0.6" strokeWidth="1.3" />
            <path d="M10 10l3 3" stroke="white" strokeOpacity="0.6" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          <span className="text-white/50 text-sm flex-1">Search...</span>
          <kbd className="text-white/40 text-xs border border-white/20 rounded px-1.5 py-0.5 font-mono">⌘K</kbd>
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Bell */}
        <button className="text-white/70 hover:text-white transition-colors p-1">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M9 2a5 5 0 00-5 5v3l-1.5 2h13L14 10V7a5 5 0 00-5-5z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M7.5 14.5a1.5 1.5 0 003 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </button>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-violet-500 flex items-center justify-center text-xs font-semibold select-none">
          GK
        </div>
      </div>
    </header>
  );
}

import React, { useEffect, useState } from 'react'
import { X, ArrowUpRight } from 'lucide-react'
import { COVERFLOW_DECKS, MARDIS_META, type DeckId } from '../data/mardisData'
import { MardisWordmark } from './MardisLogo'

interface NavbarProps {
  visible: boolean
  activeAccent: string
  onScrollToTop: () => void
  onScrollToDeck: (deckId: DeckId, cardIndex?: number) => void
  onOpenDirectory: (rowId?: string) => void
  onOpenAudit: (defaultTier?: string) => void
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
}

function formatCoimbatoreIST(): string {
  try {
    const now = new Date()
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(now)
    return `COIMBATORE ${parts} IST`
  } catch {
    return 'COIMBATORE IST'
  }
}

export const Navbar: React.FC<NavbarProps> = ({
  visible,
  activeAccent,
  onScrollToTop,
  onScrollToDeck,
  onOpenDirectory,
  onOpenAudit,
  menuOpen,
  setMenuOpen,
}) => {
  const [clockText, setClockText] = useState<string>(() => formatCoimbatoreIST())

  useEffect(() => {
    setClockText(formatCoimbatoreIST())
    const timer = window.setInterval(() => {
      setClockText(formatCoimbatoreIST())
    }, 15000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen, setMenuOpen])

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out ${
          visible || menuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="mx-auto max-w-[1480px] px-4 sm:px-8 pt-3 sm:pt-4">
          <div className="flex items-center justify-between gap-4 rounded-full bg-[#0C0A09]/82 backdrop-blur-xl border border-white/12 px-4 sm:px-6 py-2.5 shadow-[0_14px_40px_rgba(0,0,0,0.55)]">
            {/* Left: Emblem + MARDIS Wordmark */}
            <button
              type="button"
              onClick={onScrollToTop}
              aria-label="MARDIS Business Solutions — Scroll to top"
              className="cursor-pointer focus:outline-none"
            >
              <MardisWordmark compact accentColor={activeAccent !== '#0C0A09' ? activeAccent : '#C45B1A'} />
            </button>

            {/* Center Links (Desktop) */}
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7 text-xs font-medium text-white/70">
              <button
                type="button"
                onClick={() => onScrollToDeck('leakage-map')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Work
              </button>
              <button
                type="button"
                onClick={() => onOpenDirectory('b2b-industrial')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Industrial
              </button>
              <button
                type="button"
                onClick={() => onOpenDirectory('high-ticket-services')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                High-Ticket
              </button>
              <button
                type="button"
                onClick={() => onScrollToDeck('sectors-pricing', 0)}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Sectors
              </button>
              <button
                type="button"
                onClick={() => onScrollToDeck('sectors-pricing', 3)}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Pricing
              </button>
            </nav>

            {/* Right: Live IST Clock + Let's Talk + MENU */}
            <div className="flex items-center gap-2.5 sm:gap-3.5">
              <div className="hidden md:flex items-center gap-2 font-mono-tech text-[11px] tracking-wider text-white/60">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{clockText}</span>
              </div>

              <button
                type="button"
                onClick={() => onOpenAudit()}
                className="rounded-full bg-white hover:bg-white/90 text-[#0C0A09] font-bold text-xs px-4 py-2 transition-transform active:scale-[0.98] cursor-pointer whitespace-nowrap"
              >
                Let&apos;s Talk
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? 'Close menu' : 'Open index menu'}
                className="rounded-full border border-white/18 bg-white/[0.04] hover:bg-white/12 text-white font-mono-tech text-[11px] tracking-[0.16em] uppercase px-3.5 py-2 transition-colors cursor-pointer"
              >
                {menuOpen ? 'CLOSE' : 'MENU'}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen Dark Index Drawer */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="MARDIS Navigation Index"
          data-lenis-prevent
          className="fixed inset-0 z-[65] bg-[#0C0A09]/97 backdrop-blur-xl text-white overflow-y-auto px-6 sm:px-12 pt-24 pb-16"
        >
          <div className="max-w-[1240px] mx-auto">
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <div className="font-mono-tech text-xs tracking-[0.2em] text-white/55">
                {clockText} · {MARDIS_META.city.toUpperCase()}
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close index drawer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-[#0C0A09] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-10">
              {/* Column 1: 05 Revenue Decks */}
              <div className="md:col-span-6">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/45 mb-4">
                  05 COVERFLOW DECKS
                </div>
                <div className="space-y-2">
                  {COVERFLOW_DECKS.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        setMenuOpen(false)
                        onScrollToDeck(d.id)
                      }}
                      className="group w-full flex items-center justify-between py-3.5 border-b border-white/10 text-left hover:border-white/30 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-mono-tech text-xs text-white/40">{d.orderLabel}</span>
                        <span className="text-2xl sm:text-3xl font-extrabold tracking-tight group-hover:translate-x-1 transition-transform">
                          {d.name}
                        </span>
                      </div>
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: d.accent }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Column 2: Sectors + Terminal + Audit */}
              <div className="md:col-span-6 flex flex-col justify-between gap-8">
                <div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/45 mb-4">
                    TARGET SECTORS · TERMINAL DIRECTORY
                  </div>
                  <div className="space-y-3">
                    {MARDIS_META.industries.map((ind) => (
                      <button
                        key={ind.slug}
                        type="button"
                        onClick={() => {
                          setMenuOpen(false)
                          onOpenDirectory(ind.slug)
                        }}
                        className="w-full rounded-2xl border border-white/10 bg-white/[0.03] hover:border-white/30 p-4 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer"
                      >
                        <div>
                          <div className="text-base font-bold text-white">{ind.name}</div>
                          <div className="text-xs text-white/55 mt-0.5">{ind.examples}</div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-white/50 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#C45B1A]/40 bg-[#C45B1A]/10 p-6">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#FFB385]">
                    {MARDIS_META.tagline}
                  </div>
                  <p className="text-sm text-white/75 mt-2">
                    Founded by {MARDIS_META.founder} in {MARDIS_META.city}. Book a 20-minute Revenue Leak Audit to map your exact pipeline bottleneck.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false)
                      onOpenAudit()
                    }}
                    className="mt-4 rounded-full bg-white text-[#0C0A09] font-bold text-xs px-5 py-2.5 hover:bg-white/90 transition-colors cursor-pointer"
                  >
                    Book the 20-Minute Audit →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

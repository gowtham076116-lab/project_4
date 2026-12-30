import React, { useEffect, useRef, useState } from 'react'
import { Terminal, ArrowUpRight } from 'lucide-react'
import { COVERFLOW_DECKS, MARDIS_META, type DeckId } from '../data/mardisData'
import { MardisEmblem } from './MardisLogo'

interface BottomDockProps {
  activeAccent: string
  activeDeckId: DeckId | 'hero'
  onScrollToTop: () => void
  onScrollToDeck: (deckId: DeckId) => void
  onOpenDirectory: (rowId?: string) => void
}

export const BottomDock: React.FC<BottomDockProps> = ({
  activeAccent,
  activeDeckId,
  onScrollToTop,
  onScrollToDeck,
  onOpenDirectory,
}) => {
  const [openMenu, setOpenMenu] = useState<'systems' | 'sectors' | null>(null)
  const dockRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!openMenu) return
    const handleOutside = (e: MouseEvent) => {
      if (dockRef.current && !dockRef.current.contains(e.target as Node)) {
        setOpenMenu(null)
      }
    }
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null)
    }
    document.addEventListener('mousedown', handleOutside)
    window.addEventListener('keydown', handleEsc)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      window.removeEventListener('keydown', handleEsc)
    }
  }, [openMenu])

  const isHero = activeDeckId === 'hero'
  const ringColor = isHero ? 'rgba(255, 255, 255, 0.35)' : activeAccent
  const glowColor = isHero ? 'rgba(255, 255, 255, 0.14)' : `${activeAccent}88`

  return (
    <div
      ref={dockRef}
      className="pointer-events-none fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center"
    >
      {/* Upward Pop-up Jump Menu */}
      {openMenu === 'systems' && (
        <div className="pointer-events-auto mb-3 w-[290px] sm:w-[320px] rounded-2xl border border-white/15 bg-[#12100E]/95 backdrop-blur-xl p-3 shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/45 px-2.5 pb-2 border-b border-white/10">
            JUMP TO REVENUE DECK
          </div>
          <div className="mt-1.5 space-y-1">
            {COVERFLOW_DECKS.map((d) => {
              const isCurrent = activeDeckId === d.id
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    setOpenMenu(null)
                    onScrollToDeck(d.id)
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-white/12 text-white font-semibold'
                      : 'text-white/75 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: d.accent }}
                    />
                    <span>{d.name}</span>
                  </span>
                  <span className="font-mono-tech text-[10px] text-white/45">{d.orderLabel}</span>
                </button>
              )
            })}
          </div>
          <button
            type="button"
            onClick={() => {
              setOpenMenu(null)
              onOpenDirectory('revenue-leakage-map')
            }}
            className="mt-2 w-full flex items-center justify-between rounded-xl bg-white/[0.05] hover:bg-white text-white hover:text-[#0C0A09] px-3 py-2 text-xs font-medium transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5" />
              <span>Open Revenue OS Directory</span>
            </span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {openMenu === 'sectors' && (
        <div className="pointer-events-auto mb-3 w-[300px] sm:w-[340px] rounded-2xl border border-white/15 bg-[#12100E]/95 backdrop-blur-xl p-3 shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/45 px-2.5 pb-2 border-b border-white/10">
            EXPLORE BY SECTOR
          </div>
          <div className="mt-1.5 space-y-1.5">
            {MARDIS_META.industries.map((ind) => (
              <button
                key={ind.slug}
                type="button"
                onClick={() => {
                  setOpenMenu(null)
                  onOpenDirectory(ind.slug)
                }}
                className="w-full text-left rounded-xl px-3 py-2.5 hover:bg-white/[0.07] transition-colors cursor-pointer flex items-center justify-between gap-2"
              >
                <div>
                  <div className="text-xs font-bold text-white">{ind.name}</div>
                  <div className="font-telemetry text-[10px] text-[#D4AF37] mt-0.5">{ind.flow}</div>
                  <div className="text-[11px] text-white/50 mt-0.5">{ind.examples}</div>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-white/45 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Persistent Floating Pill Dock */}
      <div className="pointer-events-auto flex items-center gap-2 rounded-full bg-white/[0.08] backdrop-blur-xl border border-white/15 p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.65)]">
        {/* Left Frosted Light Wing Pill: Systems */}
        <button
          type="button"
          onClick={() => setOpenMenu((prev) => (prev === 'systems' ? null : 'systems'))}
          aria-expanded={openMenu === 'systems'}
          className={`rounded-full px-4 sm:px-5 py-2 text-xs font-semibold tracking-wide transition-all cursor-pointer ${
            openMenu === 'systems'
              ? 'bg-white text-[#0C0A09] shadow-sm'
              : 'bg-white/90 hover:bg-white text-[#0C0A09]'
          }`}
        >
          Systems
        </button>

        {/* Central Circular Dark Emblem Button with Smooth 500ms Theme Color Ring */}
        <button
          type="button"
          onClick={() => {
            setOpenMenu(null)
            onScrollToTop()
          }}
          aria-label="MARDIS — Back to top"
          className="relative w-11 h-11 rounded-full bg-[#0C0A09] flex items-center justify-center transition-all duration-500 ease-out cursor-pointer hover:scale-105"
          style={{
            border: `2px solid ${ringColor}`,
            boxShadow: `0 0 22px ${glowColor}, inset 0 0 12px ${glowColor}`,
          }}
        >
          <MardisEmblem
            className="w-6 h-6 text-white transition-colors duration-500"
            accentColor={isHero ? '#FFFFFF' : activeAccent}
          />
        </button>

        {/* Right Frosted Light Wing Pill: Sectors */}
        <button
          type="button"
          onClick={() => setOpenMenu((prev) => (prev === 'sectors' ? null : 'sectors'))}
          aria-expanded={openMenu === 'sectors'}
          className={`rounded-full px-4 sm:px-5 py-2 text-xs font-semibold tracking-wide transition-all cursor-pointer ${
            openMenu === 'sectors'
              ? 'bg-white text-[#0C0A09] shadow-sm'
              : 'bg-white/90 hover:bg-white text-[#0C0A09]'
          }`}
        >
          Sectors
        </button>
      </div>
    </div>
  )
}

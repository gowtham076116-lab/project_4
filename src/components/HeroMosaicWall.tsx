import React, { useEffect, useMemo, useRef, useState } from 'react'
import { HERO_MOSAIC_TILES, MARDIS_META } from '../data/mardisData'
import { CardArtwork } from './CardArtwork'
import { MardisEmblem } from './MardisLogo'

interface HeroMosaicWallProps {
  onSelectCard: (cardId: string) => void
  paused?: boolean
}

interface HoveredTileMeta {
  key: string
  label: string
  category: string
}

const ROW_ANIM_CLASSES = [
  'hero-marquee-row-1',
  'hero-marquee-row-2',
  'hero-marquee-row-3',
] as const

export const HeroMosaicWall: React.FC<HeroMosaicWallProps> = React.memo(
  ({ onSelectCard, paused = false }) => {
    const sectionRef = useRef<HTMLElement>(null)
    const tooltipRef = useRef<HTMLDivElement>(null)
    const rafIdRef = useRef<number | null>(null)
    const latestPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 })

    const [hoveredTile, setHoveredTile] = useState<HoveredTileMeta | null>(null)
    const [inViewport, setInViewport] = useState(true)

    // 3 balanced interactive marquee rows (8 tiles each = all 24 MARDIS tiles)
    const marqueeRows = useMemo(
      () => [
        HERO_MOSAIC_TILES.slice(0, 8),
        HERO_MOSAIC_TILES.slice(8, 16),
        HERO_MOSAIC_TILES.slice(16, 24),
      ],
      []
    )

    // Pause CSS marquee when Hero leaves viewport (0% GPU while browsing below)
    useEffect(() => {
      const el = sectionRef.current
      if (!el) return

      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0]
          if (entry) {
            setInViewport((prev) => (prev === entry.isIntersecting ? prev : entry.isIntersecting))
          }
        },
        { threshold: 0.01 }
      )

      observer.observe(el)
      return () => {
        observer.disconnect()
      }
    }, [])

    // Clean up any pending tooltip RAF on unmount
    useEffect(() => {
      return () => {
        if (rafIdRef.current !== null) {
          cancelAnimationFrame(rafIdRef.current)
          rafIdRef.current = null
        }
      }
    }, [])

    // Zero React state updates on pointermove: directly mutate tooltip DOM transform inside RAF
    const scheduleTooltipTransform = (clientX: number, clientY: number) => {
      const section = sectionRef.current
      if (!section) return
      const rect = section.getBoundingClientRect()
      const rawX = clientX - rect.left
      const rawY = clientY - rect.top
      latestPosRef.current.x = Math.max(120, Math.min(rawX, rect.width - 120))
      latestPosRef.current.y = Math.max(54, Math.min(rawY, rect.height - 24))

      if (rafIdRef.current === null) {
        rafIdRef.current = requestAnimationFrame(() => {
          rafIdRef.current = null
          const tip = tooltipRef.current
          if (tip) {
            const { x, y } = latestPosRef.current
            tip.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, calc(-100% - 14px))`
          }
        })
      }
    }

    const shouldPauseAll = paused || !inViewport
    const pauseClass = shouldPauseAll ? 'hero-marquee-paused' : ''

    return (
      <section
        ref={sectionRef}
        id="hero-stage"
        className="sticky top-0 z-10 h-[100svh] w-full overflow-hidden bg-[#0C0A09] flex items-center justify-center"
        onPointerLeave={() => setHoveredTile(null)}
      >
        {/* Fixed Static 3D Perspective Stage — no redundant overflow-hidden or preserve-3d so Row 3 3D hit-testing works 100% */}
        <div
          className="relative z-10 w-full h-full flex items-center justify-center pt-6 pb-24"
          style={{ perspective: '1400px' }}
        >
          <div
            className="w-full flex flex-col gap-3.5 sm:gap-4"
            style={{
              transform: 'rotateX(20deg) scale(1.08)',
              transformOrigin: 'center center',
            }}
          >
            {marqueeRows.map((rowTiles, rowIdx) => (
              <div key={rowIdx} className="relative w-full overflow-visible">
                {/* Each row pauses ONLY itself on hover */}
                <div
                  className={`flex w-max shrink-0 ${ROW_ANIM_CLASSES[rowIdx]} hover:[animation-play-state:paused] ${pauseClass}`}
                >
                  {[0, 1].map((dupIdx) => (
                    <div key={dupIdx} className="flex shrink-0 gap-3.5 sm:gap-4 pr-3.5 sm:pr-4">
                      {rowTiles.map((tile) => {
                        const tileKey = `r${rowIdx}-${dupIdx}-${tile.id}`
                        const isHovered = hoveredTile?.key === tileKey
                        const isDimmed = hoveredTile !== null && !isHovered

                        return (
                          <button
                            key={tileKey}
                            type="button"
                            onClick={() => onSelectCard(tile.targetCardId)}
                            onPointerEnter={(e) => {
                              setHoveredTile({
                                key: tileKey,
                                label: tile.label,
                                category: tile.category,
                              })
                              scheduleTooltipTransform(e.clientX, e.clientY)
                            }}
                            onPointerMove={(e) => scheduleTooltipTransform(e.clientX, e.clientY)}
                            onPointerLeave={() => setHoveredTile(null)}
                            onFocus={() =>
                              setHoveredTile({
                                key: tileKey,
                                label: tile.label,
                                category: tile.category,
                              })
                            }
                            onBlur={() => setHoveredTile(null)}
                            aria-label={`${tile.label} — ${tile.category}`}
                            style={{ contain: 'layout style' }}
                            className={`relative w-[205px] sm:w-[250px] md:w-[295px] aspect-[16/10] shrink-0 rounded-xl overflow-hidden text-left border transition-[transform,opacity,border-color] duration-250 ease-out cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                              isHovered
                                ? 'border-white/90 opacity-100 scale-[1.03] z-20 shadow-[0_16px_42px_rgba(0,0,0,0.72)]'
                                : isDimmed
                                  ? 'border-white/10 opacity-[0.48] scale-[0.99]'
                                  : 'border-white/15 opacity-[0.74] hover:border-white/75'
                            }`}
                          >
                            <CardArtwork variant={tile.artwork} compact />
                          </button>
                        )
                      })}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lightened Radial Vignette — strictly pointer-events-none so all 3 rows stay vibrant & clickable */}
        <div
          className="pointer-events-none absolute inset-0 z-20"
          style={{
            background:
              'radial-gradient(ellipse 76% 64% at 50% 46%, rgba(12,10,9,0.02) 0%, rgba(12,10,9,0.12) 56%, rgba(12,10,9,0.50) 84%, rgba(12,10,9,0.88) 100%)',
          }}
        />

        {/* Frameless Floating MARDIS Centerpiece — Slide 01 Official Copy, strictly pointer-events-none */}
        <div className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-6 text-center pb-16">
          <div className="flex flex-col items-center gap-2.5">
            <MardisEmblem className="w-11 h-11 md:w-14 md:h-14 text-white" accentColor="#D4AF37" />
            <h1
              className="font-display-exec text-4xl sm:text-5xl md:text-7xl font-bold tracking-[0.26em] text-white uppercase pl-[0.26em] leading-none"
              style={{ textShadow: '0 4px 28px rgba(0,0,0,0.95)' }}
            >
              {MARDIS_META.shortName}
            </h1>
            <div
              className="font-telemetry text-[10px] sm:text-xs tracking-[0.34em] text-white/85 uppercase pl-[0.34em]"
              style={{ textShadow: '0 2px 14px rgba(0,0,0,0.95)' }}
            >
              {MARDIS_META.subName}
            </div>
            <p
              className="mt-1 font-telemetry text-[10px] sm:text-xs tracking-[0.2em] text-white/95 uppercase max-w-lg"
              style={{ textShadow: '0 2px 16px rgba(0,0,0,0.95)' }}
            >
              {MARDIS_META.tagline}
            </p>
            <div
              className="font-body-exec text-[11px] sm:text-xs font-medium tracking-[0.14em] text-[#D4AF37]"
              style={{ textShadow: '0 2px 14px rgba(0,0,0,0.95)' }}
            >
              {MARDIS_META.pillars}
            </div>
          </div>

          {/* Target Audience Micro-line tucked cleanly above BottomDock */}
          <div
            className="absolute bottom-20 flex items-center gap-2 font-telemetry text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-white/75 px-4"
            style={{ textShadow: '0 2px 12px rgba(0,0,0,0.95)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F2541B] shrink-0" />
            <span>{MARDIS_META.audienceLine}</span>
          </div>
        </div>

        {/* Cursor-Following White Pill Tooltip — DOM-ref transform only (zero React state on move) */}
        <div
          ref={tooltipRef}
          aria-hidden={!hoveredTile}
          className={`pointer-events-none absolute top-0 left-0 z-30 hidden sm:flex items-center gap-2 rounded-full bg-white text-[#0C0A09] px-3.5 py-1.5 shadow-[0_12px_28px_rgba(0,0,0,0.55)] border border-black/10 will-change-transform transition-opacity duration-150 ${
            hoveredTile ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#C45B1A]" />
          <span className="text-xs font-bold tracking-tight whitespace-nowrap">
            {hoveredTile?.label ?? ''}
          </span>
          <span className="font-mono-tech text-[10px] uppercase text-black/50 whitespace-nowrap">
            {hoveredTile?.category ?? ''}
          </span>
        </div>
      </section>
    )
  }
)

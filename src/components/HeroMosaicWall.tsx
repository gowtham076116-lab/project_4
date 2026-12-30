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
  'hero-marquee-row-4',
] as const

export const HeroMosaicWall: React.FC<HeroMosaicWallProps> = React.memo(
  ({ onSelectCard, paused = false }) => {
    const sectionRef = useRef<HTMLElement>(null)
    const tooltipRef = useRef<HTMLDivElement>(null)
    const rafIdRef = useRef<number | null>(null)
    const latestPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 })

    const [hoveredTile, setHoveredTile] = useState<HoveredTileMeta | null>(null)
    const [inViewport, setInViewport] = useState(true)

    // 4 dense receding marquee rows (6 tiles each = all 24 MARDIS modules, duplicated once for seamless loop)
    const marqueeRows = useMemo(
      () => [
        HERO_MOSAIC_TILES.slice(0, 6),
        HERO_MOSAIC_TILES.slice(6, 12),
        HERO_MOSAIC_TILES.slice(12, 18),
        HERO_MOSAIC_TILES.slice(18, 24),
      ],
      []
    )

    // Pause all 4 CSS marquees when Hero leaves viewport (0% GPU while browsing below)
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
        {/* Full-bleed Receding 3D Perspective Wall — 3-4 visible layers on Desktop & edge-to-edge on Mobile */}
        <div
          className="relative z-10 w-full h-full flex items-center justify-center"
          style={{ perspective: '1100px' }}
        >
          <div
            className="w-full flex flex-col gap-2.5 sm:gap-3 -translate-y-4 md:translate-y-0"
            style={{
              transform: 'rotateX(26deg) scale(1.20)',
              transformOrigin: '50% 50%',
            }}
          >
            {marqueeRows.map((rowTiles, rowIdx) => (
              <div key={rowIdx} className="relative w-full overflow-visible">
                {/* Each row pauses ONLY itself on hover */}
                <div
                  className={`flex w-max shrink-0 ${ROW_ANIM_CLASSES[rowIdx]} hover:[animation-play-state:paused] ${pauseClass}`}
                >
                  {[0, 1].map((dupIdx) => (
                    <div
                      key={dupIdx}
                      className="flex shrink-0 gap-2.5 sm:gap-3.5 pr-2.5 sm:pr-3.5"
                    >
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
                            className={`relative w-[172px] sm:w-[198px] md:w-[225px] lg:w-[245px] aspect-[10/12] md:aspect-[5/4] shrink-0 rounded-lg sm:rounded-xl overflow-hidden text-left border transition-[transform,opacity,border-color] duration-250 ease-out cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                              isHovered
                                ? 'border-white/95 opacity-100 scale-[1.03] z-20 shadow-[0_16px_42px_rgba(0,0,0,0.75)]'
                                : isDimmed
                                  ? 'border-white/10 opacity-[0.46] scale-[0.99]'
                                  : 'border-white/14 opacity-[0.86] hover:border-white/80'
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

        {/* Balanced Spotlight Vignette — keeps top 3rd layer clearly visible on desktop & mobile */}
        <div
          className="pointer-events-none absolute inset-0 z-20"
          style={{
            background:
              'radial-gradient(ellipse 76% 62% at 50% 50%, rgba(12,10,9,0.0) 0%, rgba(12,10,9,0.12) 56%, rgba(12,10,9,0.58) 84%, rgba(12,10,9,0.92) 100%), linear-gradient(180deg, rgba(12,10,9,0.56) 0%, rgba(12,10,9,0.08) 22%, rgba(12,10,9,0.0) 50%, rgba(12,10,9,0.18) 80%, rgba(12,10,9,0.82) 100%)',
          }}
        />

        {/* Frameless Floating MARDIS Centerpiece — crisp legibility over any moving card */}
        <div className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-5 text-center pb-14">
          <div
            className="flex flex-col items-center gap-2 px-6 py-4 rounded-full"
            style={{
              background:
                'radial-gradient(ellipse 70% 70% at 50% 50%, rgba(12,10,9,0.68) 0%, rgba(12,10,9,0.34) 55%, rgba(12,10,9,0) 100%)',
            }}
          >
            <div className="flex items-center gap-2.5 sm:gap-4">
              <MardisEmblem
                className="w-9 h-9 sm:w-13 sm:h-13 md:w-15 md:h-15 text-white shrink-0"
                accentColor="#D4AF37"
              />
              <h1
                className="font-display-exec text-4xl sm:text-5xl md:text-7xl font-bold tracking-[0.14em] text-white uppercase leading-none"
                style={{ textShadow: '0 2px 18px rgba(0,0,0,1), 0 6px 32px rgba(0,0,0,0.95)' }}
              >
                {MARDIS_META.shortName}
              </h1>
            </div>
            <div
              className="font-telemetry text-[9px] sm:text-[11px] tracking-[0.32em] text-white/95 uppercase pl-[0.32em]"
              style={{ textShadow: '0 2px 14px rgba(0,0,0,1)' }}
            >
              {MARDIS_META.subName}
            </div>
            <p
              className="mt-0.5 font-telemetry text-[9px] sm:text-xs tracking-[0.15em] text-white uppercase max-w-[330px] sm:max-w-lg"
              style={{ textShadow: '0 2px 14px rgba(0,0,0,1)' }}
            >
              {MARDIS_META.tagline}
            </p>
            <div
              className="font-body-exec text-[10px] sm:text-xs font-semibold tracking-[0.12em] text-[#D4AF37]"
              style={{ textShadow: '0 2px 14px rgba(0,0,0,1)' }}
            >
              {MARDIS_META.pillars}
            </div>
          </div>

          {/* Target Audience Micro-line tucked cleanly above BottomDock */}
          <div
            className="absolute bottom-[74px] sm:bottom-20 flex items-center gap-2 font-telemetry text-[8.5px] sm:text-[10px] uppercase tracking-[0.16em] text-white/75 px-4 max-w-full"
            style={{ textShadow: '0 2px 12px rgba(0,0,0,0.95)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#F2541B] shrink-0" />
            <span className="truncate sm:whitespace-normal">{MARDIS_META.audienceLine}</span>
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
          <span className="w-1.5 h-1.5 rounded-full bg-[#F2541B]" />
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

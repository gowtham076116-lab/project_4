import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { CoverflowDeckData } from '../data/mardisData'
import { CardArtwork } from './CardArtwork'

interface CoverflowDeckProps {
  deck: CoverflowDeckData
  isActiveDeck: boolean
  jumpToCard?: { index: number; token: number } | null
  onSelectCard: (cardId: string) => void
  onOpenDirectory: (rowId?: string) => void
}

const CoverflowDeckInner: React.FC<CoverflowDeckProps> = ({
  deck,
  isActiveDeck,
  jumpToCard,
  onSelectCard,
  onOpenDirectory,
}) => {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [hasEntered, setHasEntered] = useState(false)
  const [showWireframes, setShowWireframes] = useState(false)
  const [isStageHovered, setIsStageHovered] = useState(false)
  const wheelCooldownRef = useRef<number>(0)
  const dragStartRef = useRef<{ x: number; y: number; active: boolean } | null>(null)
  const didDragRef = useRef(false)

  const total = deck.cards.length
  const activeCard = deck.cards[activeIndex] ?? deck.cards[0]

  useEffect(() => {
    if (!jumpToCard) return
    const clamped = Math.max(0, Math.min(jumpToCard.index, total - 1))
    setActiveIndex(clamped)
    setHasEntered(true)
  }, [jumpToCard, total])

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : prev))
  }, [])

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev < total - 1 ? prev + 1 : prev))
  }, [total])

  // Strict-Mode safe one-shot wireframe flip-in when deck enters viewport
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setHasEntered(true)
      setShowWireframes(false)
      return
    }

    let wireTimer: number | undefined

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShowWireframes(true)
            setHasEntered(true)
            wireTimer = window.setTimeout(() => {
              setShowWireframes(false)
            }, 680)
            observer.disconnect()
            break
          }
        }
      },
      { threshold: 0.16 }
    )

    observer.observe(el)

    return () => {
      observer.disconnect()
      if (wireTimer !== undefined) window.clearTimeout(wireTimer)
    }
  }, [])

  // Auto-slide every 5 seconds while this deck is active in viewport (pauses on hover & reduced motion)
  useEffect(() => {
    if (!isActiveDeck || isStageHovered || total <= 1) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total)
    }, 5000)

    return () => window.clearInterval(timer)
  }, [isActiveDeck, isStageHovered, activeIndex, total])

  // Keyboard Left/Right navigation when this deck is active in viewport
  useEffect(() => {
    if (!isActiveDeck) return
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return
      }
      if (e.key === 'ArrowRight') {
        goNext()
      } else if (e.key === 'ArrowLeft') {
        goPrev()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isActiveDeck, goNext, goPrev])

  // Guardrail #1: NEVER hijack vertical wheel scrolling. Only respond to intentional horizontal trackpad deltaX.
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.25 && Math.abs(e.deltaX) > 20) {
      const now = Date.now()
      if (now - wheelCooldownRef.current < 280) return
      wheelCooldownRef.current = now
      if (e.deltaX > 0) goNext()
      else goPrev()
    }
  }

  // Horizontal pointer drag / swipe without locking vertical touch scroll
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartRef.current = { x: e.clientX, y: e.clientY, active: true }
    didDragRef.current = false
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current
    if (!start || !start.active) return
    const dx = e.clientX - start.x
    const dy = e.clientY - start.y
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      didDragRef.current = true
      start.active = false
      if (dx < 0) goNext()
      else goPrev()
    }
  }

  const handlePointerUp = () => {
    if (dragStartRef.current) dragStartRef.current.active = false
  }

  const handleCardClick = (idx: number, cardId: string) => {
    if (didDragRef.current) {
      didDragRef.current = false
      return
    }
    if (idx === activeIndex) {
      onSelectCard(cardId)
    } else {
      setActiveIndex(idx)
    }
  }

  const directoryRowForDeck = (): string => {
    switch (deck.id) {
      case 'leakage-map':
        return 'revenue-leakage-map'
      case 'revenue-os':
        return 'revenue-leakage-map'
      case 'revops':
        return 'revops-infrastructure'
      case 'frontend-growth':
        return 'web-conversion'
      case 'sectors-pricing':
        return 'pricing-revenue-engine'
    }
  }

  const isLandscape = Boolean(deck.landscape)

  return (
    <section
      ref={sectionRef}
      id={`deck-${deck.id}`}
      data-deck-id={deck.id}
      className="deck-section-cv relative min-h-[100svh] w-full flex flex-col justify-between py-20 sm:py-24 px-5 sm:px-10 lg:px-14 overflow-hidden bg-[#0C0A09] border-t border-white/[0.06]"
    >
      {/* Pure Zero-Blur Multi-Stop Radial Spotlight + Horizon Floor Glow — strictly pointer-events-none */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 68% 54% at 50% 52%, ${deck.accentGlow} 0%, rgba(12,10,9,0.18) 54%, rgba(12,10,9,0) 76%), radial-gradient(ellipse 60% 14% at 50% 66%, ${deck.accentGlow} 0%, rgba(12,10,9,0) 72%)`,
        }}
      />

      {/* Massive Hollow Stroke-Outline Watermark — strictly pointer-events-none */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center overflow-hidden"
      >
        <div
          className="hollow-stroke-text font-extrabold uppercase whitespace-nowrap text-[20vw] sm:text-[15vw] lg:text-[13.5vw] tracking-[-0.04em] leading-none transition-transform duration-700 ease-out"
          style={{
            transform: `translate3d(${(activeIndex - (total - 1) / 2) * -36}px, 0, 0)`,
          }}
        >
          {deck.name} &nbsp; {deck.name}
        </div>
      </div>

      {/* Top Row: Kicker + Title (Left) & All Systems CTA (Right) */}
      <div className="relative z-20 flex items-start justify-between gap-4 max-w-[1440px] w-full mx-auto">
        <div>
          <div className="font-mono-tech text-[10px] sm:text-xs tracking-[0.2em] uppercase text-white/55">
            {deck.kicker}
          </div>
          <div className="mt-1.5 flex items-center gap-3">
            <h2 className="font-display-exec text-2xl sm:text-4xl font-bold tracking-tight text-white">
              {deck.name}
            </h2>
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0 shadow-[0_0_12px_currentColor]"
              style={{ backgroundColor: deck.accent, color: deck.accent }}
            />
          </div>
          <p className="mt-1 text-xs sm:text-sm text-white/55 font-body-exec">
            {deck.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenDirectory(directoryRowForDeck())}
          className="shrink-0 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] hover:bg-white hover:text-[#0C0A09] text-white px-4 py-2 text-xs font-medium tracking-wide transition-all duration-250 cursor-pointer"
        >
          <span>All systems</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>

      {/* Center 3D Coverflow Stage */}
      <div
        className="relative z-20 flex-1 flex items-center justify-center my-6 sm:my-8 select-none"
        style={{ perspective: '1300px', touchAction: 'pan-y' }}
        onWheel={handleWheel}
        onPointerEnter={() => setIsStageHovered(true)}
        onPointerLeave={() => setIsStageHovered(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div
          className={`relative w-full max-w-[1200px] flex items-center justify-center preserve-3d ${
            isLandscape ? 'h-[260px] sm:h-[340px] md:h-[390px]' : 'h-[350px] sm:h-[430px] md:h-[470px]'
          }`}
        >
          {deck.cards.map((card, idx) => {
            const offset = idx - activeIndex
            const absOffset = Math.abs(offset)
            const isCurrent = offset === 0

            // Stacked Coverflow geometry: active centered, upcoming fanned right, previous tucked left
            const stepX = isLandscape ? 140 : 120
            const translateX =
              offset === 0
                ? 0
                : offset > 0
                  ? (isLandscape ? 195 : 155) + (offset - 1) * stepX * 0.62
                  : -((isLandscape ? 210 : 175) + (absOffset - 1) * stepX * 0.55)

            const scale = isCurrent ? 1 : Math.max(0.72, 0.88 - (absOffset - 1) * 0.06)
            const rotateY = isCurrent ? 0 : offset > 0 ? -18 : 18
            const opacity = !hasEntered
              ? 0
              : isCurrent
                ? 1
                : offset > 0
                  ? Math.max(0.28, 0.82 - (offset - 1) * 0.18)
                  : Math.max(0.18, 0.42 - (absOffset - 1) * 0.14)
            const zIndex = 30 - absOffset * 4
            const isVisibleSlot = absOffset <= 4

            const cardDimensions = isLandscape
              ? 'w-[318px] sm:w-[460px] md:w-[560px] aspect-[16/11] sm:aspect-[16/10]'
              : 'w-[235px] sm:w-[290px] md:w-[325px] aspect-[3/4]'

            return (
              <div
                key={card.id}
                className={`absolute top-1/2 left-1/2 ${cardDimensions} transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isVisibleSlot ? 'pointer-events-auto' : 'pointer-events-none opacity-0'
                }`}
                style={{
                  zIndex,
                  opacity: isVisibleSlot ? opacity : 0,
                  transitionDelay: hasEntered && showWireframes ? `${idx * 65}ms` : '0ms',
                  transform: hasEntered
                    ? `translate3d(calc(-50% + ${translateX}px), -50%, ${isCurrent ? 40 : -absOffset * 35}px) scale(${scale}) rotateY(${rotateY}deg)`
                    : `translate3d(calc(-50% + ${translateX + 40}px), -50%, -80px) scale(${scale * 0.92}) rotateY(${rotateY - 26}deg)`,
                }}
              >
                {/* Brief Hairline Wireframe Outline during entry flip-in */}
                {showWireframes && (
                  <div
                    className="pointer-events-none absolute inset-0 rounded-2xl border border-white/35 z-30 transition-opacity duration-500"
                    style={{
                      boxShadow: `inset 0 0 24px ${deck.accentGlow}`,
                    }}
                  />
                )}

                <button
                  type="button"
                  onClick={() => handleCardClick(idx, card.id)}
                  aria-label={`${card.title} (${card.indexLabel})`}
                  className={`group relative w-full h-full rounded-2xl overflow-hidden text-left border transition-shadow duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    isCurrent
                      ? 'border-white/35'
                      : 'border-white/15 hover:border-white/35'
                  }`}
                  style={{
                    contain: 'layout paint',
                    boxShadow: isCurrent
                      ? `0 28px 70px rgba(0,0,0,0.75), 0 0 0 1px ${deck.accent}66, 0 0 42px ${deck.accentGlow}`
                      : '0 18px 42px rgba(0,0,0,0.6)',
                  }}
                >
                  <CardArtwork variant={card.artwork} urlBar={card.urlBar} />

                  {/* Subtle active card hover cue (zero backdrop-blur on animated cards) */}
                  {isCurrent && (
                    <div className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-[#0C0A09]/85 border border-white/20 px-2.5 py-1 font-mono-tech text-[10px] text-white/90 opacity-0 group-hover:opacity-100 transition-opacity">
                      Open system →
                    </div>
                  )}
                </button>
              </div>
            )
          })}
        </div>
      </div>

      {/* Bottom Active Card Readout + Arrow Controls + Progress Ticks */}
      <div className="relative z-20 flex flex-col items-center gap-3 max-w-[1440px] w-full mx-auto pb-8 sm:pb-6">
        <div className="flex items-center gap-5 sm:gap-8">
          <button
            type="button"
            onClick={goPrev}
            disabled={activeIndex === 0}
            aria-label={`Previous ${deck.name} card`}
            className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white hover:text-[#0C0A09] disabled:opacity-30 disabled:hover:bg-white/[0.04] disabled:hover:text-white flex items-center justify-center text-white transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="text-center min-w-[210px] sm:min-w-[300px]">
            <div className="font-mono-tech text-[11px] tracking-[0.2em] text-white/55">
              {activeCard.indexLabel}
            </div>
            <h3 className="text-lg sm:text-2xl font-bold tracking-tight text-white mt-0.5">
              {activeCard.title}
            </h3>
            <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-white/45 mt-1">
              {activeCard.tag}
            </div>
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={activeIndex === total - 1}
            aria-label={`Next ${deck.name} card`}
            className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white hover:text-[#0C0A09] disabled:opacity-30 disabled:hover:bg-white/[0.04] disabled:hover:text-white flex items-center justify-center text-white transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Subtle Progress Ticks */}
        <div className="flex items-center gap-1.5 mt-1">
          {deck.cards.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Jump to ${c.title}`}
              className="h-1 rounded-full transition-all duration-300 cursor-pointer"
              style={{
                width: idx === activeIndex ? '26px' : '8px',
                backgroundColor: idx === activeIndex ? deck.accent : 'rgba(255,255,255,0.22)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export const CoverflowDeck = React.memo(CoverflowDeckInner)


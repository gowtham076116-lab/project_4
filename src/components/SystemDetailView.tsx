import React, { useEffect } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, AlertTriangle, Layers } from 'lucide-react'
import { DECK_BY_ID, type SystemCard } from '../data/mardisData'
import { CardArtwork } from './CardArtwork'

interface SystemDetailViewProps {
  card: SystemCard | null
  onClose: () => void
  onBookAudit: (defaultTier?: string) => void
}

export const SystemDetailView: React.FC<SystemDetailViewProps> = ({
  card,
  onClose,
  onBookAudit,
}) => {
  useEffect(() => {
    if (!card) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [card, onClose])

  if (!card) return null

  const deck = DECK_BY_ID[card.deckId]
  const accent = card.cardAccent ?? deck.accent

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={card.title}
      data-lenis-prevent
      className="fixed inset-0 z-[75] overflow-y-auto bg-[#0C0A09] text-white"
    >
      {/* Full-bleed accent-tinted ambient backdrop — strictly pointer-events-none */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background: `radial-gradient(ellipse 75% 55% at 50% 10%, ${deck.accentGlow} 0%, rgba(12,10,9,0.75) 58%, #0C0A09 100%)`,
        }}
      />

      {/* Giant Hollow Stroke Watermark behind hero copy — strictly pointer-events-none */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-24 flex justify-center overflow-hidden"
      >
        <div className="hollow-stroke-text-accent font-extrabold uppercase whitespace-nowrap text-[18vw] lg:text-[14vw] tracking-[-0.04em] leading-none opacity-80">
          {deck.name}
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-10 pt-8 pb-24">
        {/* Top Bar: Badge (Left) + Back to Decks (Right) */}
        <div className="flex items-center justify-between gap-4">
          <div
            className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.18em]"
            style={{
              borderColor: `${accent}66`,
              backgroundColor: `${accent}1A`,
              color: '#F5F5F4',
            }}
          >
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accent }} />
            <span>{card.badge}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0C0A09]/70 backdrop-blur-md hover:bg-white hover:text-[#0C0A09] text-white px-4 py-2 text-xs font-medium tracking-wide transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to decks</span>
          </button>
        </div>

        {/* Hero Editorial Stacked Two-Tone Headline + Preview Card */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <div className="font-telemetry text-xs uppercase tracking-[0.18em] text-white/55 mb-2">
              {card.title} · {card.subtitle}
            </div>

            <h1 className="font-display-exec text-4xl sm:text-6xl md:text-[64px] font-bold tracking-[-0.03em] leading-[1.02]">
              {card.headlineLines.map((line, i) => (
                <span
                  key={i}
                  className="block"
                  style={{ color: line.accent ? accent : '#FFFFFF' }}
                >
                  {line.text}
                </span>
              ))}
            </h1>

            <p className="mt-7 text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl">
              {card.summary}
            </p>

            {/* Official Deck Spec Strip (Zero fabricated percentages) */}
            <div className="mt-8 grid grid-cols-2 gap-4 max-w-md">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="font-display-exec text-xl sm:text-2xl font-bold" style={{ color: accent }}>
                  {card.specLeft.value}
                </div>
                <div className="font-telemetry text-[10px] uppercase tracking-wider text-white/55 mt-1">
                  {card.specLeft.label}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="font-display-exec text-xl sm:text-2xl font-bold text-white">
                  {card.specRight.value}
                </div>
                <div className="font-telemetry text-[10px] uppercase tracking-wider text-white/55 mt-1">
                  {card.specRight.label}
                </div>
              </div>
            </div>
          </div>

          {/* Right Poster Visual */}
          <div className="lg:col-span-5">
            <div
              className={`w-full rounded-2xl overflow-hidden border border-white/20 ${
                deck.landscape ? 'aspect-[16/10]' : 'aspect-[3/4] max-w-[360px] mx-auto'
              }`}
              style={{
                boxShadow: `0 28px 80px rgba(0,0,0,0.7), 0 0 48px ${deck.accentGlow}`,
              }}
            >
              <CardArtwork variant={card.artwork} urlBar={card.urlBar} />
            </div>
          </div>
        </div>

        {/* Architecture Flow Pipeline Bar */}
        <div className="mt-14 rounded-2xl border border-white/12 bg-white/[0.03] p-5 sm:p-7">
          <div className="flex items-center gap-2 font-telemetry text-[11px] uppercase tracking-[0.2em] text-white/55 mb-4">
            <Layers className="w-3.5 h-3.5" style={{ color: accent }} />
            <span>MARDIS REVENUE OS ARCHITECTURE</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {card.architectureFlow.map((node, idx) => (
              <React.Fragment key={node}>
                <div
                  className="rounded-xl border px-3.5 py-2 font-telemetry text-xs font-semibold tracking-wide"
                  style={{
                    borderColor: idx === card.architectureFlow.length - 1 ? accent : 'rgba(255,255,255,0.16)',
                    backgroundColor:
                      idx === card.architectureFlow.length - 1 ? `${accent}28` : 'rgba(255,255,255,0.04)',
                    color: '#FFFFFF',
                  }}
                >
                  {node}
                </div>
                {idx < card.architectureFlow.length - 1 && (
                  <span className="font-mono-tech text-white/40 text-sm">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Problem vs Concrete Deliverables */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Traditional Stack Problem */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:p-7">
            <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-white/60 mb-4">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>{card.problemTitle}</span>
            </div>
            <ul className="space-y-3.5">
              {card.problemPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-sm text-white/75 leading-relaxed">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white/35 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* MARDIS Deliverables */}
          <div className="rounded-2xl border border-white/12 bg-white/[0.035] p-6 sm:p-7">
            <div className="flex items-center gap-2 font-telemetry text-[11px] uppercase tracking-[0.18em] text-white/80 mb-4">
              <CheckCircle2 className="w-4 h-4" style={{ color: accent }} />
              <span>MARDIS Revenue OS Deliverables</span>
            </div>
            <ul className="space-y-3.5">
              {card.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/90 leading-relaxed">
                  <span
                    className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: accent }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-12 rounded-3xl border border-white/15 bg-white/[0.04] p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="font-telemetry text-[11px] uppercase tracking-[0.2em] text-white/55">
              MARDIS / 08 · COMPLIMENTARY 20-MINUTE REVENUE LEAK AUDIT
            </div>
            <h2 className="font-display-exec text-2xl sm:text-3xl font-bold text-white mt-1.5">
              20 minutes to map where revenue is leaking.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onBookAudit(card.auditTierDefault)}
            className="shrink-0 inline-flex items-center gap-2.5 rounded-full bg-[#F2541B] hover:bg-[#ff6630] text-white font-bold text-sm px-6 py-3.5 transition-transform active:scale-[0.98] cursor-pointer shadow-[0_12px_36px_rgba(242,84,27,0.3)]"
          >
            <span>{card.isPricingTier ? 'Book 20-Min Audit for this Tier' : 'Book the 20-Minute Audit'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

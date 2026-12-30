import React, { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  Eye,
  GitBranch,
  MessageCircle,
  Search,
  Share2,
  X,
} from 'lucide-react'
import { TERMINAL_ROWS, type DirectoryWorkflowNode } from '../data/mardisData'

interface TerminalDirectoryProps {
  open: boolean
  initialRowId?: string
  onClose: () => void
  onSelectCard: (cardId: string) => void
  onBookAudit?: (defaultTier?: string) => void
}

function formatCoimbatoreClock(): string {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
    return `COIMBATORE ${parts} IST // SYSTEM CLOCK`
  } catch {
    return 'COIMBATORE IST // SYSTEM CLOCK'
  }
}

const MiniSparkline: React.FC<{ points: number[]; active?: boolean }> = React.memo(
  ({ points, active }) => {
    const max = Math.max(...points, 100)
    const min = Math.min(...points, 0)
    const range = Math.max(max - min, 1)
    const w = 52
    const h = 18
    const coords = points.map((v, i) => {
      const x = (i / Math.max(points.length - 1, 1)) * (w - 4) + 2
      const y = h - 3 - ((v - min) / range) * (h - 6)
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    const last = coords[coords.length - 1]?.split(',') ?? ['50', '9']
    return (
      <svg viewBox={`0 0 ${w} ${h}`} className="w-[52px] h-[18px] shrink-0 overflow-visible" aria-hidden="true">
        <polyline
          points={coords.join(' ')}
          fill="none"
          stroke={active ? '#F2541B' : '#D96B27'}
          strokeOpacity={active ? '1' : '0.7'}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={last[0]} cy={last[1]} r="2" fill="#F2541B" />
      </svg>
    )
  }
)

const WorkflowNodeIcon: React.FC<{ icon: DirectoryWorkflowNode['icon']; active?: boolean }> = ({
  icon,
  active,
}) => {
  const cls = active ? 'w-5 h-5 text-[#F2541B]' : 'w-4 h-4 text-white/70'
  switch (icon) {
    case 'search':
      return <Search className={cls} />
    case 'nodes':
      return <GitBranch className={cls} />
    case 'crm':
      return <Share2 className={cls} />
    case 'whatsapp':
      return <MessageCircle className={cls} />
    case 'eye':
      return <Eye className={cls} />
  }
}

export const TerminalDirectory: React.FC<TerminalDirectoryProps> = ({
  open,
  initialRowId,
  onClose,
  onSelectCard,
  onBookAudit,
}) => {
  const [activeRowId, setActiveRowId] = useState<string>(initialRowId || TERMINAL_ROWS[0].id)
  const [wipeRevealed, setWipeRevealed] = useState(false)
  const [clockText, setClockText] = useState<string>(() => formatCoimbatoreClock())

  useEffect(() => {
    if (open) {
      setActiveRowId(initialRowId || TERMINAL_ROWS[0].id)
      setClockText(formatCoimbatoreClock())
    }
  }, [open, initialRowId])

  useEffect(() => {
    if (!open) return
    const timer = window.setInterval(() => {
      setClockText(formatCoimbatoreClock())
    }, 15000)
    return () => window.clearInterval(timer)
  }, [open])

  // Diagonal clip-path wipe entrance (~0.5s)
  useEffect(() => {
    if (!open) {
      setWipeRevealed(false)
      return
    }
    const raf = requestAnimationFrame(() => {
      setWipeRevealed(true)
    })
    return () => cancelAnimationFrame(raf)
  }, [open])

  // ESC to close
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  const activeRow = useMemo(
    () => TERMINAL_ROWS.find((r) => r.id === activeRowId) ?? TERMINAL_ROWS[0],
    [activeRowId]
  )

  if (!open) return null

  const t = activeRow.telemetry
  // Semicircular arc math for Card 01 (r=64, 220deg arc ~ 245px length)
  const gaugeArcLen = 245
  const gaugeOffset = gaugeArcLen - (gaugeArcLen * Math.min(100, Math.max(10, t.card01.gaugePct))) / 100

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="MARDIS Revenue OS Directory Explorer"
      data-lenis-prevent
      className="fixed inset-0 z-[70] bg-[#0A0908] text-[#F5F5F4] font-body-exec overflow-y-auto transition-[clip-path] duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{
        clipPath: wipeRevealed
          ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'
          : 'polygon(100% 0, 100% 0, 100% 0, 100% 0)',
      }}
    >
      {/* Top Executive Header Bar */}
      <header className="sticky top-0 z-20 bg-[#0A0908]/95 border-b border-white/[0.08]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-7 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="font-display-exec font-bold text-lg sm:text-xl text-white tracking-tight">
              MARDIS
            </span>
            <span className="font-telemetry text-white/30 text-sm">//</span>
            <span className="font-display-exec font-semibold text-sm sm:text-lg text-white/90 tracking-tight truncate">
              REVENUE OS DIRECTORY EXPLORER
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="shrink-0 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#151311] hover:bg-white hover:text-[#0A0908] text-white/90 px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to the work</span>
          </button>
        </div>

        {/* Thin Live Telemetry Status Strip */}
        <div className="border-t border-white/[0.06] bg-[#0D0C0B]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-7 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div className="flex items-center gap-3 min-w-0">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#22C55E]/12 border border-[#22C55E]/35 px-2.5 py-0.5 font-telemetry text-[10px] text-[#4ADE80] shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
                LIVE TELEMETRY
              </span>
              <span className="font-telemetry text-[11px] text-white/55 truncate">
                SYSTEMS // <span className="text-white/80">{t.statusStripTitle}</span> · COIMBATORE, TN
              </span>
            </div>
            <div className="font-telemetry text-[10px] sm:text-[11px] text-white/50 hidden sm:block">
              {clockText}
            </div>
          </div>
        </div>
      </header>

      {/* Main 2-Column Command Grid */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-7 py-5 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT COLUMN (lg:col-span-3) — 01 / DIRECTORY TREE */}
          <aside className="lg:col-span-3 rounded-xl bg-[#11100F] border border-white/[0.08] p-3.5 flex flex-col">
            <div className="font-telemetry text-[11px] tracking-[0.14em] text-[#D96B27] uppercase mb-2.5">
              01 / DIRECTORY TREE
            </div>

            <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/[0.07]">
              <span className="font-telemetry text-[10px] text-white/50 tracking-wider">
                [ {TERMINAL_ROWS.length} SYSTEMS IN DIRECTORY ]
              </span>
              <svg viewBox="0 0 46 14" className="w-11 h-3.5" aria-hidden="true">
                <polyline
                  points="2,10 12,4 22,11 32,3 44,7"
                  fill="none"
                  stroke="#D96B27"
                  strokeWidth="1.2"
                />
                <circle cx="12" cy="4" r="1.6" fill="#F2541B" />
                <circle cx="32" cy="3" r="1.6" fill="#F2541B" />
              </svg>
            </div>

            {/* 12 Selectable Directory Rows */}
            <nav aria-label="MARDIS Revenue OS Directory" className="space-y-1.5">
              {TERMINAL_ROWS.map((row) => {
                const isActive = row.id === activeRow.id
                return (
                  <button
                    key={row.id}
                    type="button"
                    onClick={() => setActiveRowId(row.id)}
                    className={`w-full text-left rounded-lg px-3 py-2 transition-colors cursor-pointer border ${
                      isActive
                        ? 'bg-[#D96B27]/[0.12] border-[#D96B27]/80 shadow-[inset_0_0_24px_rgba(217,107,39,0.08)]'
                        : 'bg-[#151312] border-white/[0.05] hover:border-white/20 hover:bg-[#191715]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`font-telemetry text-[11px] shrink-0 ${
                            isActive ? 'text-[#F2541B] font-semibold' : 'text-white/40'
                          }`}
                        >
                          {row.num}
                        </span>
                        <span
                          className={`text-[13px] truncate ${
                            isActive ? 'text-white font-semibold' : 'text-white/80 font-medium'
                          }`}
                        >
                          {row.label}
                        </span>
                      </div>

                      {isActive ? (
                        <span className="shrink-0 font-telemetry text-[10px] font-semibold text-[#FFB385] bg-[#D96B27]/20 border border-[#D96B27]/50 rounded px-1.5 py-0.5">
                          {row.telemetry.rightBadge}
                        </span>
                      ) : (
                        <MiniSparkline points={row.telemetry.sparkline} />
                      )}
                    </div>

                    {isActive && (
                      <div className="mt-1.5 flex items-center gap-2 pl-6">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F2541B]" />
                        <span className="font-telemetry text-[9px] tracking-wider uppercase text-[#F59E6C] bg-black/35 border border-[#D96B27]/35 rounded px-1.5 py-0.5">
                          {row.telemetry.activeTag}
                        </span>
                      </div>
                    )}
                  </button>
                )
              })}
            </nav>

            {/* Bottom RevOps Layer Strip */}
            <div className="mt-3.5 pt-3 border-t border-white/[0.07] flex items-center justify-between gap-2">
              <span className="font-telemetry text-[9px] text-white/45 tracking-wider truncate">
                SYSTEM REVOPS LAYER: n8n → CRM → WHATSAPP
              </span>
              <svg viewBox="0 0 36 12" className="w-9 h-3 shrink-0" aria-hidden="true">
                <path
                  d="M1 6 H9 L12 2 L15 10 L18 3 L21 9 L24 6 H35"
                  fill="none"
                  stroke="#D96B27"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </aside>

          {/* RIGHT COLUMN (lg:col-span-9) — 02 / SYSTEM ARCHITECTURE & TELEMETRY MATRIX */}
          <div key={activeRow.id} className="lg:col-span-9 space-y-4">
            <div className="flex items-center justify-between">
              <div className="font-telemetry text-[11px] tracking-[0.14em] text-[#D96B27] uppercase">
                02 / SYSTEM ARCHITECTURE &amp; TELEMETRY MATRIX
              </div>
              <span className="font-telemetry text-[10px] text-white/40 hidden sm:inline">
                CLICK ANY TELEMETRY CARD TO OPEN SYSTEM SPEC
              </span>
            </div>

            {/* TOP FULL-WIDTH WORKFLOW PANEL */}
            <section
              className="animate-telemetry-in rounded-xl bg-[#11100F] border border-white/[0.08] p-4 sm:p-5 overflow-hidden"
              style={{ contain: 'layout style' }}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-display-exec font-semibold text-sm sm:text-base text-white tracking-tight">
                    CURRENT SYSTEM <span className="text-white/35">//</span>{' '}
                    <span className="font-telemetry text-[#F2541B]">{activeRow.num}</span> ·{' '}
                    {t.workflowTitle}
                  </h2>
                  <p className="text-xs sm:text-[13px] text-white/55 mt-1 max-w-3xl">
                    {activeRow.description}
                  </p>
                </div>
              </div>

              {/* Interactive 5-Node Horizontal SVG Architecture Flow */}
              <div className="mt-5 relative overflow-x-auto pb-2">
                <div className="min-w-[680px]">
                  {/* Mini Docked Telemetry Charts above/along flow */}
                  <div className="grid grid-cols-5 items-center relative pt-6 pb-3">
                    {/* Connecting Animated SVG Track behind nodes */}
                    <svg
                      viewBox="0 0 900 90"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-[90px]"
                      aria-hidden="true"
                    >
                      {/* Base Subtle Rails */}
                      <line
                        x1="90"
                        y1="45"
                        x2="810"
                        y2="45"
                        stroke="rgba(255,255,255,0.12)"
                        strokeWidth="1.5"
                      />
                      {/* Upper Bypass Branch from Node 2 -> Node 4 */}
                      <path
                        d="M 270 45 L 330 14 L 585 14 L 630 45"
                        fill="none"
                        stroke="rgba(255,255,255,0.12)"
                        strokeWidth="1.2"
                      />
                      {/* Animated Copper Signal Packets along main rail */}
                      <line
                        x1="90"
                        y1="45"
                        x2="810"
                        y2="45"
                        stroke="#F2541B"
                        strokeWidth="2"
                        strokeDasharray="10 54"
                        strokeLinecap="round"
                        className="animate-flow-packet"
                      />
                      {/* Animated Copper Signal Packet along bypass branch */}
                      <path
                        d="M 270 45 L 330 14 L 585 14 L 630 45"
                        fill="none"
                        stroke="#D96B27"
                        strokeWidth="1.6"
                        strokeDasharray="8 56"
                        strokeLinecap="round"
                        className="animate-flow-packet"
                      />
                      {/* Static Junction Dots */}
                      <circle cx="180" cy="45" r="3.5" fill="#F2541B" />
                      <circle cx="360" cy="45" r="3.5" fill="#F2541B" />
                      <circle cx="540" cy="45" r="3.5" fill="#F2541B" />
                      <circle cx="720" cy="45" r="3.5" fill="#F2541B" />
                    </svg>

                    {/* Mini Sparkline Chart docked between Node 3 and Node 4 */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none hidden sm:flex absolute left-[57%] -top-1 -translate-x-1/2 rounded-md bg-[#161412] border border-white/10 px-2 py-1 items-center"
                    >
                      <MiniSparkline points={[22, 48, 38, 66, 54, 88]} active />
                    </div>

                    {/* Mini Bar Chart docked between Node 4 and Node 5 */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none hidden sm:flex absolute left-[79%] -top-1 -translate-x-1/2 rounded-md bg-[#161412] border border-white/10 px-2 py-1 items-end gap-0.5 h-7"
                    >
                      {[35, 55, 42, 70, 60, 88, 100].map((h, i) => (
                        <span
                          key={i}
                          className="w-1 rounded-t-xs bg-[#D96B27]"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>

                    {/* 5 Workflow Nodes */}
                    {t.workflowNodes.map((node, idx) => (
                      <div key={idx} className="relative z-10 flex flex-col items-center text-center px-2">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center border transition-transform ${
                            node.active
                              ? 'bg-[#1D120C] border-[#F2541B] shadow-[0_0_24px_rgba(242,84,27,0.38)] scale-105'
                              : 'bg-[#161413] border-white/18'
                          }`}
                        >
                          <WorkflowNodeIcon icon={node.icon} active={node.active} />
                        </div>
                        <div
                          className={`mt-2.5 text-[11px] font-semibold tracking-wide uppercase ${
                            node.active ? 'text-[#FFB385]' : 'text-white/85'
                          }`}
                        >
                          {node.title}
                        </div>
                        {node.subtitle && (
                          <div className="font-telemetry text-[10px] text-white/45 mt-0.5">
                            {node.subtitle}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Centered Amber SLA Pill */}
              <div className="mt-2 flex justify-center">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#D96B27]/14 border border-[#D96B27]/50 px-4 py-1 font-telemetry text-[11px] text-[#FFB385]">
                  <span>{t.slaText}</span>
                </div>
              </div>
            </section>

            {/* MIDDLE 3-COLUMN BENTO ROW (Cards 01, 02, 03) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* CARD 01 — SPEED-TO-LEAD / ARC GAUGE */}
              <button
                type="button"
                onClick={() => onSelectCard(t.card01.targetCardId)}
                style={{ animationDelay: '40ms', contain: 'layout style' }}
                className="animate-telemetry-in group text-left rounded-xl bg-[#11100F] border border-white/[0.08] hover:border-[#D96B27]/60 p-4 flex flex-col justify-between transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B27]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-telemetry text-[10px] text-white/80 tracking-wider uppercase truncate">
                    {t.card01.kicker}
                  </span>
                  <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#22C55E]/12 border border-[#22C55E]/35 px-2 py-0.5 font-telemetry text-[9px] text-[#4ADE80]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
                    {t.card01.pill}
                  </span>
                </div>

                {/* Semicircular Copper Arc Gauge */}
                <div className="relative my-3 flex items-center justify-center">
                  <svg viewBox="0 0 180 125" className="w-[175px] h-[118px]" aria-hidden="true">
                    {/* Track Arc */}
                    <path
                      d="M 28 106 A 64 64 0 1 1 152 106"
                      fill="none"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="8"
                      strokeLinecap="round"
                    />
                    {/* Active Copper Arc */}
                    <path
                      d="M 28 106 A 64 64 0 1 1 152 106"
                      fill="none"
                      stroke="url(#mardisGaugeGrad)"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={gaugeArcLen}
                      strokeDashoffset={gaugeOffset}
                    />
                    <defs>
                      <linearGradient id="mardisGaugeGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#9A4115" />
                        <stop offset="55%" stopColor="#D96B27" />
                        <stop offset="100%" stopColor="#F2541B" />
                      </linearGradient>
                    </defs>
                    {/* Subtle Scale Ticks */}
                    <text x="20" y="114" fill="rgba(255,255,255,0.35)" fontSize="8" fontFamily="JetBrains Mono">0</text>
                    <text x="84" y="24" fill="rgba(255,255,255,0.35)" fontSize="8" fontFamily="JetBrains Mono">50</text>
                    <text x="148" y="114" fill="rgba(255,255,255,0.35)" fontSize="8" fontFamily="JetBrains Mono">100</text>
                  </svg>

                  <div className="absolute inset-0 flex flex-col items-center justify-center pt-5">
                    <div className="font-display-exec font-bold text-3xl text-white leading-none">
                      {t.card01.value}
                    </div>
                    <div className="font-telemetry text-[10px] text-white/50 tracking-widest mt-1">
                      {t.card01.unit}
                    </div>
                  </div>
                </div>

                {/* Bottom Flow Badge */}
                <div className="flex items-center justify-center gap-1.5 font-telemetry text-[9px] text-white/65">
                  {t.card01.flow.map((step, i) => (
                    <React.Fragment key={step}>
                      <span className="rounded bg-white/[0.05] border border-white/10 px-2 py-0.5">
                        {step}
                      </span>
                      {i < t.card01.flow.length - 1 && (
                        <span className="text-[#D96B27]">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </button>

              {/* CARD 02 — GOOGLE SEARCH INTERCEPT / INTENT */}
              <button
                type="button"
                onClick={() => onSelectCard(t.card02.targetCardId)}
                style={{ animationDelay: '80ms', contain: 'layout style' }}
                className="animate-telemetry-in group text-left rounded-xl bg-[#11100F] border border-white/[0.08] hover:border-[#D96B27]/60 p-4 flex flex-col justify-between transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B27]"
              >
                <div className="font-telemetry text-[10px] text-white/80 tracking-wider uppercase">
                  {t.card02.kicker}
                </div>

                {/* Dark Search Query Pill + Filter Chips */}
                <div className="my-3 space-y-2.5">
                  <div className="rounded-lg bg-[#181614] border border-white/12 px-3 py-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <Search className="w-3.5 h-3.5 text-white/45 shrink-0" />
                      <span className="text-xs text-white/90 truncate">{t.card02.query}</span>
                    </div>
                    <span className="w-4 h-4 rounded-full bg-[#D96B27]/25 text-[#F2541B] flex items-center justify-center shrink-0">
                      <X className="w-2.5 h-2.5" />
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {t.card02.chips.map((chip) => (
                      <span
                        key={chip}
                        className="font-telemetry text-[9px] text-white/65 bg-white/[0.04] border border-white/10 rounded px-2 py-0.5"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Split: Mini Intent Arc + Search Volume Sparkline */}
                <div className="grid grid-cols-2 gap-3 items-end pt-2 border-t border-white/[0.06]">
                  <div className="relative flex flex-col items-center">
                    <svg viewBox="0 0 100 58" className="w-24 h-14" aria-hidden="true">
                      <path
                        d="M 10 52 A 40 40 0 0 1 90 52"
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 10 52 A 40 40 0 0 1 78 24"
                        fill="none"
                        stroke="#D96B27"
                        strokeWidth="6"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="-mt-7 text-center">
                      <div className="font-display-exec font-bold text-base text-[#FFB385] leading-none">
                        {t.card02.highlightValue}
                      </div>
                      <div className="font-telemetry text-[8px] text-white/45 mt-1">
                        {t.card02.highlightLabel}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end justify-end gap-1.5">
                    <svg viewBox="0 0 96 36" className="w-full h-9" aria-hidden="true">
                      <line x1="0" y1="34" x2="96" y2="34" stroke="rgba(255,255,255,0.08)" />
                      <polyline
                        points="4,28 18,22 30,26 44,14 58,20 74,10 92,4"
                        fill="none"
                        stroke="#F2541B"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className="font-telemetry text-[9px] text-white/45">
                      LAYER:{' '}
                      <span className="text-[#F2541B] font-semibold">{t.card02.channelLabel}</span>
                    </div>
                  </div>
                </div>
              </button>

              {/* CARD 03 — B2B INDUSTRIAL WEB UX / MINI BROWSER SCHEMATIC */}
              <button
                type="button"
                onClick={() => onSelectCard(t.card03.targetCardId)}
                style={{ animationDelay: '120ms', contain: 'layout style' }}
                className="animate-telemetry-in group text-left rounded-xl bg-[#11100F] border border-white/[0.08] hover:border-[#D96B27]/60 p-4 flex flex-col justify-between transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B27]"
              >
                <div className="font-telemetry text-[10px] text-white/80 tracking-wider uppercase mb-3">
                  {t.card03.kicker}
                </div>

                {/* Mini Dark Browser Frame */}
                <div className="flex-1 rounded-lg border border-white/12 bg-[#161514] overflow-hidden flex flex-col">
                  <div className="px-2.5 py-1.5 border-b border-white/10 bg-[#1D1B19] flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
                      <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
                      <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
                    </div>
                    <span className="font-telemetry text-[8px] text-white/45 truncate max-w-[140px]">
                      {t.card03.url}
                    </span>
                  </div>

                  {/* Isometric Vector CNC / Industrial Schematic + RFQ Builder Skeleton */}
                  <div className="flex-1 p-2.5 grid grid-cols-12 gap-2 items-center">
                    <div className="col-span-6 flex items-center justify-center">
                      <svg viewBox="0 0 120 88" className="w-full h-20" aria-hidden="true">
                        {/* Isometric Machine Housing */}
                        <polygon points="18,62 56,78 104,58 66,42" fill="#232120" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
                        <polygon points="18,62 18,28 56,44 56,78" fill="#1A1817" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
                        <polygon points="56,78 56,44 104,24 104,58" fill="#2B2826" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
                        <polygon points="18,28 66,10 104,24 56,44" fill="#322E2C" stroke="rgba(255,255,255,0.32)" strokeWidth="1" />
                        {/* Spindle Window & Accent LED */}
                        <polygon points="64,46 94,34 94,54 64,66" fill="#12100F" stroke="#D96B27" strokeWidth="1" />
                        <circle cx="44" cy="48" r="2.2" fill="#22C55E" />
                        <line x1="72" y1="44" x2="72" y2="57" stroke="#F2541B" strokeWidth="1.5" />
                      </svg>
                    </div>

                    <div className="col-span-6 rounded-md bg-black/35 border border-white/10 p-2 space-y-1.5">
                      <div className="font-telemetry text-[8px] text-[#FFB385] tracking-wider">
                        {t.card03.builderTitle}
                      </div>
                      <div className="h-2 rounded bg-white/12 w-full" />
                      <div className="h-2 rounded bg-white/10 w-4/5" />
                      <div className="h-2 rounded bg-[#D96B27]/55 w-3/5" />
                      <div className="h-2 rounded bg-white/8 w-5/6" />
                    </div>
                  </div>

                  {/* Caption Bar */}
                  <div className="px-2.5 py-1.5 bg-black/50 border-t border-white/10 font-telemetry text-[8.5px] text-white/75 truncate">
                    {t.card03.caption}
                  </div>
                </div>
              </button>
            </div>

            {/* BOTTOM 2-COLUMN ROW (Card 04 + Founder Revenue Pipeline Overview) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* LEFT: CARD 04 — 3/7/14-DAY PROPOSAL DRIP */}
              <button
                type="button"
                onClick={() => onSelectCard(t.card04.targetCardId)}
                style={{ animationDelay: '150ms', contain: 'layout style' }}
                className="animate-telemetry-in group text-left rounded-xl bg-[#11100F] border border-white/[0.08] hover:border-[#D96B27]/60 p-4 flex flex-col justify-between gap-4 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B27]"
              >
                <div className="font-telemetry text-[10px] text-white/80 tracking-wider uppercase">
                  {t.card04.kicker}
                </div>

                <div className="grid grid-cols-12 gap-3 items-center">
                  {/* Horizontal Milestone Track */}
                  <div className="col-span-6">
                    <div className="relative flex items-center justify-between px-1">
                      <div className="absolute left-3 right-3 top-1/2 -translate-y-1/2 h-[2px] bg-white/12" />
                      <div className="absolute left-3 right-1/3 top-1/2 -translate-y-1/2 h-[2px] bg-[#D96B27]" />
                      {t.card04.steps.map((step, idx) => (
                        <div key={step} className="relative z-10 flex flex-col items-center">
                          <span
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              idx <= 1
                                ? 'bg-[#1F120A] border-[#F2541B]'
                                : 'bg-[#161412] border-[#D96B27]/70'
                            }`}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#F2541B]" />
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-2.5 flex items-center justify-between font-telemetry text-[8.5px] text-white/55">
                      {t.card04.steps.map((step) => (
                        <span key={step}>{step}</span>
                      ))}
                    </div>
                  </div>

                  {/* Mini Pipeline Status Bar Chart */}
                  <div className="col-span-3 flex flex-col items-center">
                    <div className="flex items-end gap-1 h-10 w-full justify-center">
                      {t.card04.bars.map((pct, i) => (
                        <span
                          key={i}
                          className="w-1.5 rounded-t-xs"
                          style={{
                            height: `${pct}%`,
                            backgroundColor: i >= 5 ? '#F2541B' : 'rgba(217,107,39,0.55)',
                          }}
                        />
                      ))}
                    </div>
                    <span className="font-telemetry text-[8px] text-white/45 mt-1.5">
                      PIPELINE STATUS
                    </span>
                  </div>

                  {/* Highlighted Cadence Box */}
                  <div className="col-span-3 rounded-lg bg-[#D96B27]/12 border border-[#D96B27]/55 py-2 px-2 text-center">
                    <div className="font-display-exec font-bold text-base text-[#FFB385] leading-none">
                      {t.card04.badgeValue}
                    </div>
                    <div className="font-telemetry text-[8px] text-white/60 mt-1">
                      {t.card04.badgeLabel}
                    </div>
                  </div>
                </div>
              </button>

              {/* RIGHT: TRADITIONAL STACK VS MARDIS REVENUE OS + BOOK 20-MINUTE AUDIT CTA */}
              <div
                style={{ animationDelay: '180ms', contain: 'layout style' }}
                className="animate-telemetry-in rounded-xl bg-[#11100F] border border-white/[0.08] p-4 flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-telemetry text-[10px] text-white/80 tracking-wider uppercase">
                    TRADITIONAL STACK VS MARDIS REVENUE OS
                  </span>
                  {onBookAudit && (
                    <button
                      type="button"
                      onClick={() => onBookAudit(t.auditTier)}
                      className="shrink-0 inline-flex items-center gap-1 rounded-md bg-[#F2541B] hover:bg-[#ff6630] text-white font-semibold text-[11px] px-3 py-1 transition-colors cursor-pointer"
                    >
                      <span>Book the 20-Minute Audit</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  )}
                </div>

                {/* Clean 2-Column Operating Reality Comparison */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="rounded-lg bg-[#151311] border border-white/[0.06] p-2.5">
                    <div className="font-telemetry text-[8.5px] text-white/45 uppercase tracking-wider">
                      TRADITIONAL STACK
                    </div>
                    <p className="text-[11px] text-white/65 leading-relaxed mt-1">
                      {t.comparison.traditional}
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#D96B27]/[0.1] border border-[#D96B27]/40 p-2.5">
                    <div className="font-telemetry text-[8.5px] text-[#FFB385] uppercase tracking-wider">
                      MARDIS REVENUE OS
                    </div>
                    <p className="text-[11px] text-white/90 leading-relaxed mt-1">
                      {t.comparison.mardis}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

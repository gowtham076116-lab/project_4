import React from 'react'
import type { ArtworkVariant } from '../data/mardisData'

interface CardArtworkProps {
  variant: ArtworkVariant
  compact?: boolean
  urlBar?: string
  className?: string
}

const BrowserChrome: React.FC<{
  url: string
  accent: string
  children: React.ReactNode
  compact?: boolean
}> = ({ url, accent, children, compact }) => (
  <div className="w-full h-full flex flex-col bg-[#141210] overflow-hidden select-none">
    <div
      className={`flex items-center justify-between border-b border-white/10 bg-[#1B1816] shrink-0 ${
        compact ? 'px-2 py-1' : 'px-3.5 py-2'
      }`}
    >
      <div className="flex items-center gap-1.5">
        <span className={`${compact ? 'w-1.5 h-1.5' : 'w-2.5 h-2.5'} rounded-full bg-[#FF5F56]`} />
        <span className={`${compact ? 'w-1.5 h-1.5' : 'w-2.5 h-2.5'} rounded-full bg-[#FFBD2E]`} />
        <span className={`${compact ? 'w-1.5 h-1.5' : 'w-2.5 h-2.5'} rounded-full bg-[#27C93F]`} />
      </div>
      <div
        className={`font-telemetry text-white/60 bg-black/40 border border-white/10 rounded-full truncate ${
          compact ? 'text-[7px] px-2 py-0.5 max-w-[120px]' : 'text-[10px] px-3 py-0.5 max-w-[280px]'
        }`}
      >
        {url}
      </div>
      <div
        className={`${compact ? 'w-3 h-1' : 'w-6 h-1.5'} rounded-full`}
        style={{ backgroundColor: accent }}
      />
    </div>
    <div className="relative flex-1 overflow-hidden">{children}</div>
  </div>
)

const CardArtworkInner: React.FC<CardArtworkProps> = ({
  variant,
  compact = false,
  urlBar,
  className = '',
}) => {
  const pad = compact ? 'p-2.5' : 'p-5 md:p-6'

  switch (variant) {
    // ──────────────────────────────────────────────────────────────────────────
    // DECK 01 · REVENUE LEAKAGE MAP (MARDIS / 02 — Steel Blue #5B82D6)
    // ──────────────────────────────────────────────────────────────────────────
    case 'os-acquire':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#0B101D] text-white select-none ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(91,130,214,0.45),transparent_58%)]" />
          <div className={`absolute -right-2 -top-3 font-extrabold leading-none text-[#5B82D6]/25 ${compact ? 'text-[48px]' : 'text-[130px]'}`}>
            01
          </div>
          <div className={`relative z-10 h-full flex flex-col justify-between ${pad}`}>
            <span className={`font-telemetry text-[#93B4FA] uppercase tracking-widest ${compact ? 'text-[7px]' : 'text-[10px]'}`}>
              MARDIS / 02 · STAGE 01
            </span>
            <div className="my-auto">
              <div className={`font-display-exec font-bold tracking-tight leading-none ${compact ? 'text-xl' : 'text-5xl'}`}>
                ACQUIRE
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {['ADS & INBOUND', 'WEB CONV.', 'CAPTURE'].map((chip) => (
                  <span key={chip} className={`font-telemetry bg-[#5B82D6]/25 border border-[#5B82D6]/50 rounded px-2 py-0.5 text-[#CFE0FF] ${compact ? 'text-[5px]' : 'text-[10px]'}`}>
                    {chip}
                  </span>
                ))}
              </div>
            </div>
            <div className={`font-telemetry uppercase text-white/60 ${compact ? 'text-[6px]' : 'text-[10px]'}`}>
              ADS &amp; INBOUND · WEBSITE · CAPTURE
            </div>
          </div>
        </div>
      )

    case 'os-respond':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#5B82D6] text-white select-none ${className}`}>
          <div className={`absolute -right-2 -top-3 font-extrabold leading-none text-black/20 ${compact ? 'text-[48px]' : 'text-[130px]'}`}>
            02
          </div>
          <div className={`relative z-10 h-full flex flex-col justify-between ${pad}`}>
            <span className={`font-telemetry text-white/85 uppercase tracking-widest ${compact ? 'text-[7px]' : 'text-[10px]'}`}>
              MARDIS / 02 · STAGE 02
            </span>
            <div className="my-auto">
              <div className={`font-display-exec font-bold tracking-tight leading-none ${compact ? 'text-xl' : 'text-5xl'}`}>
                RESPOND
              </div>
              <div className={`font-telemetry mt-2.5 bg-black/25 inline-block rounded px-2 py-1 ${compact ? 'text-[6px]' : 'text-xs'}`}>
                &lt; 60s TARGET · WA ROUTING
              </div>
            </div>
            <div className={`font-telemetry uppercase text-white/85 ${compact ? 'text-[6px]' : 'text-[10px]'}`}>
              SPEED-TO-LEAD · REP ASSIGNMENT
            </div>
          </div>
        </div>
      )

    case 'os-convert':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#EEF2FA] text-[#0B101D] select-none ${className}`}>
          <div className={`absolute -right-2 -top-3 font-extrabold leading-none text-[#5B82D6]/20 ${compact ? 'text-[48px]' : 'text-[130px]'}`}>
            03
          </div>
          <div className={`relative z-10 h-full flex flex-col justify-between ${pad}`}>
            <span className={`font-telemetry font-semibold text-[#3B62BA] uppercase tracking-widest ${compact ? 'text-[7px]' : 'text-[10px]'}`}>
              MARDIS / 02 · STAGE 03
            </span>
            <div className="my-auto">
              <div className={`font-display-exec font-bold tracking-tight leading-none ${compact ? 'text-xl' : 'text-5xl'}`}>
                CONVERT
              </div>
              <div className="mt-3 flex gap-1.5">
                {['QUOTE / RFQ', '3/7/14 DRIP', 'PIPELINE'].map((c) => (
                  <span key={c} className={`font-telemetry bg-[#0B101D]/10 rounded px-1.5 py-0.5 ${compact ? 'text-[5px]' : 'text-[9px]'}`}>
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <div className={`font-telemetry font-semibold uppercase text-[#0B101D]/65 ${compact ? 'text-[6px]' : 'text-[10px]'}`}>
              QUOTE / RFQ · FOLLOW-UP ENGINE
            </div>
          </div>
        </div>
      )

    case 'traditional-stack':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#151211] text-white select-none ${className}`}>
          <div className={`relative z-10 h-full flex flex-col justify-between ${pad}`}>
            <span className={`font-telemetry text-white/55 uppercase tracking-widest ${compact ? 'text-[7px]' : 'text-[10px]'}`}>
              MARDIS / 02 · DIAGNOSIS
            </span>
            <div className="space-y-1.5 my-auto">
              {[
                'Leads sit in inboxes / spreadsheets',
                'Quotes go out with no follow-up',
                'Customer history fragmented',
              ].map((line) => (
                <div key={line} className={`rounded-lg bg-white/[0.04] border border-white/10 ${compact ? 'px-2 py-1 text-[6.5px]' : 'px-3 py-2 text-xs'} text-white/70`}>
                  × {line}
                </div>
              ))}
            </div>
            <div>
              <div className={`font-display-exec font-bold tracking-tight leading-none ${compact ? 'text-sm' : 'text-2xl'}`}>
                TRADITIONAL STACK
              </div>
              <div className={`font-telemetry text-white/45 uppercase mt-1 ${compact ? 'text-[5.5px]' : 'text-[10px]'}`}>
                SILENT HANDOFF LEAKAGE
              </div>
            </div>
          </div>
        </div>
      )

    case 'mardis-revenue-os':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#0E1320] text-white select-none ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_80%,rgba(91,130,214,0.4),transparent_60%)]" />
          <div className={`relative z-10 h-full flex flex-col justify-between ${pad}`}>
            <span className={`font-telemetry text-[#93B4FA] uppercase tracking-widest ${compact ? 'text-[7px]' : 'text-[10px]'}`}>
              MARDIS / 02 · OPERATING LAYER
            </span>
            <div className="grid grid-cols-2 gap-1.5 my-auto">
              {['MARKETING', 'SALES', 'DELIVERY', 'RETENTION'].map((stage, i) => (
                <div key={stage} className={`rounded-lg border ${i === 1 ? 'bg-[#5B82D6] border-[#93B4FA] text-white' : 'bg-white/[0.05] border-white/12 text-white/85'} ${compact ? 'p-1.5' : 'p-2.5'}`}>
                  <div className={`font-telemetry opacity-65 ${compact ? 'text-[5px]' : 'text-[8px]'}`}>0{i + 1}</div>
                  <div className={`font-display-exec font-bold ${compact ? 'text-[8px]' : 'text-xs'}`}>{stage}</div>
                </div>
              ))}
            </div>
            <div>
              <div className={`font-display-exec font-bold tracking-tight leading-none ${compact ? 'text-sm' : 'text-2xl'}`}>
                MARDIS REVENUE OS
              </div>
              <div className={`font-telemetry text-white/60 uppercase mt-1 ${compact ? 'text-[5.5px]' : 'text-[10px]'}`}>
                3/7/14 FOLLOW-UPS · FOUNDER VISIBILITY
              </div>
            </div>
          </div>
        </div>
      )

    // ──────────────────────────────────────────────────────────────────────────
    // DECK 02 · THE MARDIS REVENUE OS (MARDIS / 03 — 4 System Accents)
    // ──────────────────────────────────────────────────────────────────────────
    case 'sys-01-revops':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#171309] text-white select-none ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(212,175,55,0.38),transparent_60%)]" />
          <div className={`absolute -right-2 -top-3 font-extrabold leading-none text-[#D4AF37]/20 ${compact ? 'text-[48px]' : 'text-[130px]'}`}>
            01
          </div>
          <div className={`relative z-10 h-full flex flex-col justify-between ${pad}`}>
            <span className={`font-telemetry text-[#D4AF37] uppercase tracking-widest ${compact ? 'text-[7px]' : 'text-[10px]'}`}>
              SYSTEM / 01
            </span>
            <div className="my-auto">
              <div className={`font-display-exec font-bold tracking-tight leading-none text-white ${compact ? 'text-xl' : 'text-5xl'}`}>
                REVOPS
              </div>
              <div className={`mt-2.5 font-telemetry text-[#F0D678] ${compact ? 'text-[6.5px]' : 'text-xs'}`}>
                ROUTE · AUTOMATE · MEASURE
              </div>
            </div>
            <div className={`border-t border-[#D4AF37]/30 pt-2 font-telemetry uppercase text-white/55 ${compact ? 'text-[5.5px]' : 'text-[10px]'}`}>
              MARDIS REVENUE OS · GOLD LAYER
            </div>
          </div>
        </div>
      )

    case 'sys-02-web':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#091716] text-white select-none ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(45,212,191,0.35),transparent_60%)]" />
          <div className={`absolute -right-2 -top-3 font-extrabold leading-none text-[#2DD4BF]/20 ${compact ? 'text-[48px]' : 'text-[130px]'}`}>
            02
          </div>
          <div className={`relative z-10 h-full flex flex-col justify-between ${pad}`}>
            <span className={`font-telemetry text-[#2DD4BF] uppercase tracking-widest ${compact ? 'text-[7px]' : 'text-[10px]'}`}>
              SYSTEM / 02
            </span>
            <div className="my-auto">
              <div className={`font-display-exec font-bold tracking-tight leading-none text-white ${compact ? 'text-xl' : 'text-5xl'}`}>
                WEB
              </div>
              <div className={`mt-2.5 font-telemetry text-[#99F6E4] ${compact ? 'text-[6.5px]' : 'text-xs'}`}>
                CONVERT · CAPTURE · QUALIFY
              </div>
            </div>
            <div className={`border-t border-[#2DD4BF]/30 pt-2 font-telemetry uppercase text-white/55 ${compact ? 'text-[5.5px]' : 'text-[10px]'}`}>
              MARDIS REVENUE OS · TEAL LAYER
            </div>
          </div>
        </div>
      )

    case 'sys-03-growth':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#0B1120] text-white select-none ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(91,130,214,0.4),transparent_60%)]" />
          <div className={`absolute -right-2 -top-3 font-extrabold leading-none text-[#5B82D6]/20 ${compact ? 'text-[48px]' : 'text-[130px]'}`}>
            03
          </div>
          <div className={`relative z-10 h-full flex flex-col justify-between ${pad}`}>
            <span className={`font-telemetry text-[#93B4FA] uppercase tracking-widest ${compact ? 'text-[7px]' : 'text-[10px]'}`}>
              SYSTEM / 03
            </span>
            <div className="my-auto">
              <div className={`font-display-exec font-bold tracking-tight leading-none text-white ${compact ? 'text-xl' : 'text-5xl'}`}>
                GROWTH
              </div>
              <div className={`mt-2.5 font-telemetry text-[#BFDBFE] ${compact ? 'text-[6.5px]' : 'text-xs'}`}>
                ACQUIRE · ATTRIBUTE · OPTIMIZE
              </div>
            </div>
            <div className={`border-t border-[#5B82D6]/30 pt-2 font-telemetry uppercase text-white/55 ${compact ? 'text-[5.5px]' : 'text-[10px]'}`}>
              MARDIS REVENUE OS · BLUE LAYER
            </div>
          </div>
        </div>
      )

    case 'sys-04-creative':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#19100B] text-white select-none ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(224,134,82,0.42),transparent_60%)]" />
          <div className={`absolute -right-2 -top-3 font-extrabold leading-none text-[#E08652]/20 ${compact ? 'text-[48px]' : 'text-[130px]'}`}>
            04
          </div>
          <div className={`relative z-10 h-full flex flex-col justify-between ${pad}`}>
            <span className={`font-telemetry text-[#E08652] uppercase tracking-widest ${compact ? 'text-[7px]' : 'text-[10px]'}`}>
              SYSTEM / 04
            </span>
            <div className="my-auto">
              <div className={`font-display-exec font-bold tracking-tight leading-none text-white ${compact ? 'text-xl' : 'text-5xl'}`}>
                CREATIVE
              </div>
              <div className={`mt-2.5 font-telemetry text-[#F6BFA0] ${compact ? 'text-[6.5px]' : 'text-xs'}`}>
                POSITION · COMMUNICATE · SCALE
              </div>
            </div>
            <div className={`border-t border-[#E08652]/30 pt-2 font-telemetry uppercase text-white/55 ${compact ? 'text-[5.5px]' : 'text-[10px]'}`}>
              MARDIS REVENUE OS · COPPER LAYER
            </div>
          </div>
        </div>
      )

    // ──────────────────────────────────────────────────────────────────────────
    // DECK 03 · REVOPS INFRASTRUCTURE (MARDIS / 04 — Copper #E08652)
    // ──────────────────────────────────────────────────────────────────────────
    case 'system-pipeline':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#F4EFE6] text-[#11100E] select-none ${className}`}>
          <div className={`relative z-10 h-full flex flex-col justify-between ${pad}`}>
            <span className={`font-telemetry font-semibold uppercase tracking-widest text-[#C45B1A] ${compact ? 'text-[7px]' : 'text-[10px]'}`}>
              MARDIS / 04 · PIPELINE
            </span>
            <svg viewBox="0 0 240 120" className="w-full my-auto">
              <line x1="20" y1="60" x2="220" y2="60" stroke="#E08652" strokeWidth="2.5" />
              {[
                { x: 32, t: 'WEB' },
                { x: 92, t: 'n8n' },
                { x: 152, t: 'CRM' },
                { x: 210, t: 'WA' },
              ].map((n, i) => (
                <g key={n.t}>
                  <rect x={n.x - 22} y="42" width="44" height="36" rx="7" fill={i === 1 ? '#E08652' : '#11100E'} />
                  <text x={n.x} y="63" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono">{n.t}</text>
                </g>
              ))}
            </svg>
            <div className="border-t border-black/15 pt-2">
              <div className={`font-display-exec font-bold tracking-tight leading-none ${compact ? 'text-sm' : 'text-2xl'}`}>
                WEB / ADS → n8n
              </div>
              <div className={`font-telemetry uppercase text-black/60 mt-1 ${compact ? 'text-[5.5px]' : 'text-[10px]'}`}>
                → CRM → WHATSAPP / MAIL
              </div>
            </div>
          </div>
        </div>
      )

    case 'speed-to-lead':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#140E0A] text-white select-none ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(224,134,82,0.42),transparent_60%)]" />
          <div className={`absolute -right-2 -top-2 font-extrabold leading-none text-[#E08652]/20 ${compact ? 'text-[44px]' : 'text-[112px]'}`}>
            60s
          </div>
          <div className={`relative z-10 h-full flex flex-col justify-between ${pad}`}>
            <span className={`font-telemetry text-[#E08652] uppercase tracking-widest ${compact ? 'text-[7px]' : 'text-[10px]'}`}>
              MARDIS / 04 · RESPONSE TARGET
            </span>
            <div className="my-auto">
              <div className={`font-display-exec font-bold tracking-tight leading-none ${compact ? 'text-2xl' : 'text-5xl'}`}>
                &lt; 60s
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {['INSTANT ASSIGN', 'ROUND-ROBIN'].map((c) => (
                  <span key={c} className={`font-telemetry bg-[#E08652]/20 border border-[#E08652]/45 rounded px-2 py-0.5 text-[#F6BFA0] ${compact ? 'text-[5px]' : 'text-[9px]'}`}>
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <div className={`font-telemetry uppercase text-white/55 ${compact ? 'text-[5.5px]' : 'text-[10px]'}`}>
              SPEED-TO-LEAD ARCHITECTURE
            </div>
          </div>
        </div>
      )

    case 'proposal-drips':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#E08652] text-[#0C0A09] select-none ${className}`}>
          <div className={`relative z-10 h-full flex flex-col justify-between ${pad}`}>
            <span className={`font-telemetry font-bold uppercase tracking-widest ${compact ? 'text-[7px]' : 'text-[10px]'}`}>
              MARDIS / 04 · DRIP CADENCE
            </span>
            <svg viewBox="0 0 240 84" className="w-full my-auto">
              <line x1="22" y1="40" x2="218" y2="40" stroke="#0C0A09" strokeWidth="2.5" />
              {[
                { x: 34, d: 'D03', t: 'FOLLOW-UP' },
                { x: 120, d: 'D07', t: 'FOLLOW-UP' },
                { x: 206, d: 'D14', t: 'REACTIVATE' },
              ].map((n) => (
                <g key={n.d}>
                  <circle cx={n.x} cy="40" r="16" fill="#0C0A09" />
                  <text x={n.x} y="43" textAnchor="middle" fill="#F4EFE6" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono">{n.d}</text>
                  <text x={n.x} y="72" textAnchor="middle" fill="#0C0A09" fontSize="7" fontWeight="700" fontFamily="JetBrains Mono">{n.t}</text>
                </g>
              ))}
            </svg>
            <div>
              <div className={`font-display-exec font-bold tracking-tight leading-none ${compact ? 'text-base' : 'text-4xl'}`}>
                3 / 7 / 14
              </div>
              <div className={`font-telemetry font-semibold uppercase mt-1 ${compact ? 'text-[5.5px]' : 'text-[10px]'}`}>
                AUTOMATED PROPOSAL DRIPS
              </div>
            </div>
          </div>
        </div>
      )

    case 'pipeline-control':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#16120F] text-white select-none ${className}`}>
          <div className={`relative z-10 h-full flex flex-col justify-between ${pad}`}>
            <span className={`font-telemetry text-[#E08652] uppercase tracking-widest ${compact ? 'text-[7px]' : 'text-[10px]'}`}>
              MARDIS / 04 · GOVERNANCE
            </span>
            <div className="grid grid-cols-3 gap-1.5 my-auto">
              {[
                { num: '01', lbl: 'DEAL STAGES' },
                { num: '02', lbl: 'REP ACTIVITY' },
                { num: '03', lbl: 'MGMT VIEW' },
              ].map((b, i) => (
                <div key={b.lbl} className={`rounded-lg border ${i === 2 ? 'bg-[#E08652] border-[#F6BFA0] text-[#0C0A09]' : 'bg-white/[0.05] border-white/15 text-white'} ${compact ? 'p-1.5' : 'p-2.5'}`}>
                  <div className={`font-telemetry font-bold ${compact ? 'text-[6px]' : 'text-[9px]'}`}>{b.num}</div>
                  <div className={`font-telemetry font-semibold mt-2 leading-tight ${compact ? 'text-[5px]' : 'text-[8px]'}`}>{b.lbl}</div>
                </div>
              ))}
            </div>
            <div>
              <div className={`font-display-exec font-bold tracking-tight leading-none ${compact ? 'text-sm' : 'text-3xl'}`}>
                PIPELINE CONTROL
              </div>
              <div className={`font-telemetry text-white/55 uppercase mt-1 ${compact ? 'text-[5.5px]' : 'text-[10px]'}`}>
                FOUNDER-LEVEL VISIBILITY
              </div>
            </div>
          </div>
        </div>
      )

    // ──────────────────────────────────────────────────────────────────────────
    // DECK 04 · WEB + CREATIVE + ACQUISITION (MARDIS / 05 — Teal #2DD4BF)
    // ──────────────────────────────────────────────────────────────────────────
    case 'frontend-funnel':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#0A1716] text-white select-none ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_25%,rgba(45,212,191,0.34),transparent_60%)]" />
          <div className={`relative z-10 h-full flex flex-col justify-between ${pad}`}>
            <span className={`font-telemetry text-[#2DD4BF] uppercase tracking-widest ${compact ? 'text-[7px]' : 'text-[10px]'}`}>
              MARDIS / 05 · FUNNEL
            </span>
            <div className="space-y-1.5 my-auto">
              {[
                { s: 'ATTENTION', d: 'Creative' },
                { s: 'INTEREST', d: 'Landing page' },
                { s: 'INTENT', d: 'Lead capture' },
                { s: 'REVENUE', d: 'CRM / Sales' },
              ].map((r, i) => (
                <div key={r.s} className={`flex items-center justify-between rounded-md border ${i === 3 ? 'bg-[#2DD4BF] border-[#99F6E4] text-[#0A1716] font-bold' : 'bg-white/[0.05] border-white/12 text-white'} ${compact ? 'px-2 py-0.5 text-[6px]' : 'px-3 py-1.5 text-xs'}`}>
                  <span className="font-telemetry">{r.s}</span>
                  <span className="opacity-75">{r.d}</span>
                </div>
              ))}
            </div>
            <div className={`font-telemetry uppercase text-white/55 ${compact ? 'text-[5.5px]' : 'text-[10px]'}`}>
              ATTENTION → INTEREST → INTENT → REVENUE
            </div>
          </div>
        </div>
      )

    case 'web-conversion':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#F1F7F6] text-[#0A1716] select-none ${className}`}>
          <div className={`relative z-10 h-full flex flex-col justify-between ${pad}`}>
            <span className={`font-telemetry font-semibold text-[#0F766E] uppercase tracking-widest ${compact ? 'text-[7px]' : 'text-[10px]'}`}>
              MARDIS / 05 · WEB UX
            </span>
            <div className="my-auto">
              <div className={`font-display-exec font-bold tracking-tight leading-[0.95] ${compact ? 'text-lg' : 'text-4xl'}`}>
                MOBILE-FIRST
                <br />
                CONVERSION.
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {['B2B / D2C', 'WEBHOOK CAPTURE'].map((c) => (
                  <span key={c} className={`font-telemetry bg-[#0A1716] text-[#2DD4BF] rounded px-2 py-0.5 ${compact ? 'text-[5px]' : 'text-[9px]'}`}>
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <div className={`font-telemetry font-semibold uppercase text-[#0A1716]/60 ${compact ? 'text-[5.5px]' : 'text-[10px]'}`}>
              CONVERT · CAPTURE · QUALIFY
            </div>
          </div>
        </div>
      )

    case 'commercial-creative':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#17110C] text-white select-none ${className}`}>
          <div className="absolute inset-3 border border-[#E08652]/30 pointer-events-none" />
          <div className={`relative z-10 h-full flex flex-col justify-between ${pad}`}>
            <span className={`font-telemetry text-[#E08652] uppercase tracking-widest ${compact ? 'text-[7px]' : 'text-[10px]'}`}>
              MARDIS / 05 · PRODUCTION
            </span>
            <div className="my-auto">
              <div className={`font-display-exec font-bold tracking-tight leading-[0.95] ${compact ? 'text-lg' : 'text-4xl'}`}>
                SCRIPT +
                <br />
                STORYBOARD
              </div>
              <div className={`font-telemetry text-white/65 mt-2 ${compact ? 'text-[6px]' : 'text-xs'}`}>
                HIGH-PRODUCTION EDITS · REELS / HERO / ADS
              </div>
            </div>
            <div className={`font-telemetry uppercase text-[#E08652] ${compact ? 'text-[5.5px]' : 'text-[10px]'}`}>
              POSITION · COMMUNICATE · SCALE
            </div>
          </div>
        </div>
      )

    case 'performance-growth':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#0D1322] text-white select-none ${className}`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(91,130,214,0.38),transparent_60%)]" />
          <div className={`relative z-10 h-full flex flex-col justify-between ${pad}`}>
            <span className={`font-telemetry text-[#93B4FA] uppercase tracking-widest ${compact ? 'text-[7px]' : 'text-[10px]'}`}>
              MARDIS / 05 · PERFORMANCE
            </span>
            <div className="my-auto">
              <div className={`font-display-exec font-bold tracking-tight leading-[0.95] ${compact ? 'text-lg' : 'text-4xl'}`}>
                META +
                <br />
                GOOGLE
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {['REGIONAL TARGETING', 'CLOSED ATTR.'].map((c) => (
                  <span key={c} className={`font-telemetry bg-[#5B82D6]/25 border border-[#5B82D6]/50 rounded px-2 py-0.5 text-[#CFE0FF] ${compact ? 'text-[5px]' : 'text-[9px]'}`}>
                    {c}
                  </span>
                ))}
              </div>
            </div>
            <div className={`font-telemetry uppercase text-white/60 ${compact ? 'text-[5.5px]' : 'text-[10px]'}`}>
              CLOSED-REVENUE ATTRIBUTION
            </div>
          </div>
        </div>
      )

    // ──────────────────────────────────────────────────────────────────────────
    // DECK 05 · SECTORS & PRICING (MARDIS / 06–07 · WIDE LANDSCAPE BROWSER CARDS)
    // ──────────────────────────────────────────────────────────────────────────
    case 'sector-b2b-industrial':
      return (
        <BrowserChrome url={urlBar ?? 'mardis.systems/sectors/01-b2b-industrial'} accent="#D4AF37" compact={compact}>
          <div className={`w-full h-full bg-[#12110E] text-white grid grid-cols-12 ${compact ? 'p-2 gap-1.5' : 'p-3.5 sm:p-5 md:p-6 gap-2.5 sm:gap-5'}`}>
            <div className="col-span-7 flex flex-col justify-between min-w-0">
              <span className={`font-telemetry text-[#D4AF37] uppercase ${compact ? 'text-[6px]' : 'text-[8px] sm:text-[10px]'}`}>
                MARDIS / 06 · SECTOR 01
              </span>
              <div>
                <div className={`font-display-exec font-bold tracking-tight leading-none ${compact ? 'text-xs' : 'text-lg sm:text-2xl md:text-3xl'}`}>
                  01 B2B INDUSTRIAL
                </div>
                <div className={`font-telemetry text-white/65 mt-1 leading-snug ${compact ? 'text-[5.5px]' : 'text-[8.5px] sm:text-xs'}`}>
                  Manufacturing · Machinery · Component suppliers
                </div>
              </div>
              <span className={`inline-block w-fit rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#F0D678] font-telemetry ${compact ? 'text-[5.5px] px-1.5 py-0.5' : 'text-[8px] sm:text-[11px] px-2.5 sm:px-3 py-0.5 sm:py-1'}`}>
                RFQ → Quote → Follow-up
              </span>
            </div>
            <div className={`col-span-5 rounded-xl bg-white/[0.04] border border-white/10 ${compact ? 'p-1.5' : 'p-2 sm:p-2.5'} flex flex-col justify-between`}>
              <div className={`font-telemetry text-[#D4AF37] ${compact ? 'text-[5px]' : 'text-[7px] sm:text-[9px]'}`}>OPERATING FLOW</div>
              <div className={`space-y-1 font-telemetry text-white/75 ${compact ? 'text-[5.5px]' : 'text-[7px] sm:text-[8.5px]'}`}>
                <div className="rounded bg-white/8 px-1.5 py-0.5 truncate">01 RFQ Capture</div>
                <div className="rounded bg-white/8 px-1.5 py-0.5 truncate">02 Quote Sent</div>
                <div className="rounded bg-[#D4AF37]/25 px-1.5 py-0.5 text-[#F0D678] truncate">03 3/7/14 Follow-up</div>
              </div>
            </div>
          </div>
        </BrowserChrome>
      )

    case 'sector-high-ticket':
      return (
        <BrowserChrome url={urlBar ?? 'mardis.systems/sectors/02-high-ticket'} accent="#2DD4BF" compact={compact}>
          <div className={`w-full h-full bg-[#0E1414] text-white grid grid-cols-12 ${compact ? 'p-2 gap-1.5' : 'p-3.5 sm:p-5 md:p-6 gap-2.5 sm:gap-5'}`}>
            <div className="col-span-7 flex flex-col justify-between min-w-0">
              <span className={`font-telemetry text-[#2DD4BF] uppercase ${compact ? 'text-[6px]' : 'text-[8px] sm:text-[10px]'}`}>
                MARDIS / 06 · SECTOR 02
              </span>
              <div>
                <div className={`font-display-exec font-bold tracking-tight leading-none ${compact ? 'text-xs' : 'text-lg sm:text-2xl md:text-3xl'}`}>
                  02 HIGH-TICKET
                </div>
                <div className={`font-telemetry text-white/65 mt-1 leading-snug ${compact ? 'text-[5.5px]' : 'text-[8.5px] sm:text-xs'}`}>
                  Clinics · Interiors · Real estate
                </div>
              </div>
              <span className={`inline-block w-fit rounded-full bg-[#2DD4BF]/20 border border-[#2DD4BF]/50 text-[#99F6E4] font-telemetry ${compact ? 'text-[5.5px] px-1.5 py-0.5' : 'text-[8px] sm:text-[11px] px-2.5 sm:px-3 py-0.5 sm:py-1'}`}>
                Lead → Consult → Close
              </span>
            </div>
            <div className={`col-span-5 rounded-xl bg-white/[0.04] border border-white/10 ${compact ? 'p-1.5' : 'p-2 sm:p-2.5'} flex flex-col justify-between`}>
              <div className={`font-telemetry text-[#2DD4BF] ${compact ? 'text-[5px]' : 'text-[7px] sm:text-[9px]'}`}>OPERATING FLOW</div>
              <div className={`space-y-1 font-telemetry text-white/75 ${compact ? 'text-[5.5px]' : 'text-[7px] sm:text-[8.5px]'}`}>
                <div className="rounded bg-white/8 px-1.5 py-0.5 truncate">01 Lead Capture</div>
                <div className="rounded bg-white/8 px-1.5 py-0.5 truncate">02 Consultation</div>
                <div className="rounded bg-[#2DD4BF]/25 px-1.5 py-0.5 text-[#99F6E4] truncate">03 Structured Close</div>
              </div>
            </div>
          </div>
        </BrowserChrome>
      )

    case 'sector-retainer-dist':
      return (
        <BrowserChrome url={urlBar ?? 'mardis.systems/sectors/03-retainer-distribution'} accent="#5B82D6" compact={compact}>
          <div className={`w-full h-full bg-[#0F121A] text-white grid grid-cols-12 ${compact ? 'p-2 gap-1.5' : 'p-3.5 sm:p-5 md:p-6 gap-2.5 sm:gap-5'}`}>
            <div className="col-span-7 flex flex-col justify-between min-w-0">
              <span className={`font-telemetry text-[#93B4FA] uppercase ${compact ? 'text-[6px]' : 'text-[8px] sm:text-[10px]'}`}>
                MARDIS / 06 · SECTOR 03
              </span>
              <div>
                <div className={`font-display-exec font-bold tracking-tight leading-none ${compact ? 'text-xs' : 'text-lg sm:text-2xl md:text-3xl'}`}>
                  03 RETAINER / DIST.
                </div>
                <div className={`font-telemetry text-white/65 mt-1 leading-snug ${compact ? 'text-[5.5px]' : 'text-[8.5px] sm:text-xs'}`}>
                  Wholesalers · Agencies · Maintenance
                </div>
              </div>
              <span className={`inline-block w-fit rounded-full bg-[#5B82D6]/20 border border-[#5B82D6]/50 text-[#CFE0FF] font-telemetry ${compact ? 'text-[5.5px] px-1.5 py-0.5' : 'text-[8px] sm:text-[11px] px-2.5 sm:px-3 py-0.5 sm:py-1'}`}>
                Onboard → Renew → Expand
              </span>
            </div>
            <div className={`col-span-5 rounded-xl bg-white/[0.04] border border-white/10 ${compact ? 'p-1.5' : 'p-2 sm:p-2.5'} flex flex-col justify-between`}>
              <div className={`font-telemetry text-[#93B4FA] ${compact ? 'text-[5px]' : 'text-[7px] sm:text-[9px]'}`}>OPERATING FLOW</div>
              <div className={`space-y-1 font-telemetry text-white/75 ${compact ? 'text-[5.5px]' : 'text-[7px] sm:text-[8.5px]'}`}>
                <div className="rounded bg-white/8 px-1.5 py-0.5 truncate">01 Onboard Account</div>
                <div className="rounded bg-white/8 px-1.5 py-0.5 truncate">02 Renew Cadence</div>
                <div className="rounded bg-[#5B82D6]/25 px-1.5 py-0.5 text-[#CFE0FF] truncate">03 Expand LTV</div>
              </div>
            </div>
          </div>
        </BrowserChrome>
      )

    case 'pricing-revops':
      return (
        <BrowserChrome url={urlBar ?? 'mardis.co/tiers/01-revops-setup'} accent="#D4AF37" compact={compact}>
          <div className={`w-full h-full bg-[#13120E] text-white flex flex-col justify-between ${compact ? 'p-2' : 'p-3.5 sm:p-5 md:p-6'}`}>
            <div className="flex items-center justify-between gap-2">
              <span className={`font-telemetry text-[#D4AF37] uppercase ${compact ? 'text-[5.5px]' : 'text-[8px] sm:text-[10px]'}`}>
                MARDIS / 07 · TIER 01
              </span>
              <span className={`font-telemetry bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#F0D678] rounded-full ${compact ? 'text-[5px] px-1.5 py-0.5' : 'text-[8px] sm:text-[10px] px-2 sm:px-2.5 py-0.5'}`}>
                INFRASTRUCTURE
              </span>
            </div>
            <div className="flex items-end justify-between gap-2 sm:gap-3 my-auto">
              <div className="min-w-0">
                <div className={`font-telemetry text-white/55 ${compact ? 'text-[5.5px]' : 'text-[8.5px] sm:text-xs'}`}>01 REVOPS SETUP</div>
                <div className={`font-display-exec font-bold tracking-tight leading-none text-white mt-1 whitespace-nowrap ${compact ? 'text-sm' : 'text-xl sm:text-3xl md:text-4xl'}`}>
                  ₹25K – ₹45K
                </div>
              </div>
              {!compact && (
                <div className="text-right font-telemetry text-[7.5px] sm:text-[10px] text-white/75 space-y-0.5 sm:space-y-1 shrink-0">
                  <div>✓ Speed to Lead System</div>
                  <div>✓ CRM Setup</div>
                  <div>✓ Automated Follow-ups</div>
                  <div>✓ Sales Funnel Improvements</div>
                </div>
              )}
            </div>
            <div className={`border-t border-white/10 pt-1.5 sm:pt-2 flex items-center justify-between font-telemetry text-white/55 ${compact ? 'text-[4.5px]' : 'text-[7.5px] sm:text-[10px]'}`}>
              <span className="truncate pr-2">DEPTH OF TRANSFORMATION</span>
              <span className="text-[#D4AF37] shrink-0">BOOK 20-MIN AUDIT →</span>
            </div>
          </div>
        </BrowserChrome>
      )

    case 'pricing-growth':
      return (
        <BrowserChrome url={urlBar ?? 'mardis.co/tiers/02-growth-retainer'} accent="#5B82D6" compact={compact}>
          <div className={`w-full h-full bg-[#10131C] text-white flex flex-col justify-between ${compact ? 'p-2' : 'p-3.5 sm:p-5 md:p-6'}`}>
            <div className="flex items-center justify-between gap-2">
              <span className={`font-telemetry text-[#93B4FA] uppercase ${compact ? 'text-[5.5px]' : 'text-[8px] sm:text-[10px]'}`}>
                MARDIS / 07 · TIER 02
              </span>
              <span className={`font-telemetry bg-[#5B82D6]/20 border border-[#5B82D6]/50 text-[#CFE0FF] rounded-full ${compact ? 'text-[5px] px-1.5 py-0.5' : 'text-[8px] sm:text-[10px] px-2 sm:px-2.5 py-0.5'}`}>
                OPTIMIZATION
              </span>
            </div>
            <div className="flex items-end justify-between gap-2 sm:gap-3 my-auto">
              <div className="min-w-0">
                <div className={`font-telemetry text-white/55 ${compact ? 'text-[5.5px]' : 'text-[8.5px] sm:text-xs'}`}>02 GROWTH RETAINER</div>
                <div className={`font-display-exec font-bold tracking-tight leading-none text-white mt-1 whitespace-nowrap ${compact ? 'text-sm' : 'text-lg sm:text-3xl md:text-4xl'}`}>
                  ₹15K – ₹30K<span className={compact ? 'text-[7px]' : 'text-[10px] sm:text-lg text-white/60'}> / MO</span>
                </div>
              </div>
              {!compact && (
                <div className="text-right font-telemetry text-[7.5px] sm:text-[10px] text-white/75 space-y-0.5 sm:space-y-1 shrink-0">
                  <div>✓ AD Campaign Management</div>
                  <div>✓ Revenue Leak Analysis</div>
                  <div>✓ Landing page optimization</div>
                  <div>✓ Online Presence</div>
                </div>
              )}
            </div>
            <div className={`border-t border-white/10 pt-1.5 sm:pt-2 flex items-center justify-between font-telemetry text-white/55 ${compact ? 'text-[4.5px]' : 'text-[7.5px] sm:text-[10px]'}`}>
              <span className="truncate pr-2">CONTINUOUS OPTIMIZATION</span>
              <span className="text-[#93B4FA] shrink-0">BOOK 20-MIN AUDIT →</span>
            </div>
          </div>
        </BrowserChrome>
      )

    case 'pricing-engine':
      return (
        <BrowserChrome url={urlBar ?? 'mardis.co/tiers/03-revenue-engine'} accent="#E08652" compact={compact}>
          <div className={`w-full h-full bg-[#1C140E] text-white flex flex-col justify-between border-t border-[#E08652]/30 ${compact ? 'p-2' : 'p-3.5 sm:p-5 md:p-6'}`}>
            <div className="flex items-center justify-between gap-2">
              <span className={`font-telemetry text-[#E08652] uppercase ${compact ? 'text-[5.5px]' : 'text-[8px] sm:text-[10px]'}`}>
                MARDIS / 07 · TIER 03
              </span>
              <span className={`font-telemetry bg-[#F2541B] text-white rounded-full ${compact ? 'text-[5px] px-1.5 py-0.5' : 'text-[8px] sm:text-[10px] px-2 sm:px-2.5 py-0.5'}`}>
                TRANSFORMATION
              </span>
            </div>
            <div className="flex items-end justify-between gap-2 sm:gap-3 my-auto">
              <div className="min-w-0">
                <div className={`font-telemetry text-white/60 ${compact ? 'text-[5.5px]' : 'text-[8.5px] sm:text-xs'}`}>03 REVENUE ENGINE</div>
                <div className={`font-display-exec font-bold tracking-tight leading-none text-white mt-1 whitespace-nowrap ${compact ? 'text-xs' : 'text-lg sm:text-3xl md:text-4xl'}`}>
                  ₹1.35L – ₹1.85L
                </div>
              </div>
              {!compact && (
                <div className="text-right font-telemetry text-[7.5px] sm:text-[10px] text-white/80 space-y-0.5 sm:space-y-1 shrink-0">
                  <div>✓ B2B &amp; D2C Architecture</div>
                  <div>✓ Complete Infrastructure</div>
                  <div>✓ Complete Optimization</div>
                  <div>✓ Branding &amp; Promotions</div>
                </div>
              )}
            </div>
            <div className={`border-t border-white/12 pt-1.5 sm:pt-2 flex items-center justify-between font-telemetry text-white/65 ${compact ? 'text-[4.5px]' : 'text-[7.5px] sm:text-[10px]'}`}>
              <span className="truncate pr-2">FOUR CONNECTED SYSTEMS</span>
              <span className="text-[#F2541B] shrink-0">BOOK 20-MIN AUDIT →</span>
            </div>
          </div>
        </BrowserChrome>
      )
  }
}

export const CardArtwork = React.memo(CardArtworkInner)

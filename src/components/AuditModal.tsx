import React, { useEffect, useState } from 'react'
import { X, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react'
import { MARDIS_META } from '../data/mardisData'

export interface MardisQueryRecord {
  ticketId: string
  name: string
  company: string
  phone: string
  sector: string
  tier: string
  bottleneck: string
  status: 'New'
  createdAt: string
}

interface AuditModalProps {
  open: boolean
  defaultTier?: string
  onClose: () => void
}

function generateTicketId(): string {
  const randomPart = Math.floor(1000 + Math.random() * 9000)
  return `MRD-2026-${randomPart}`
}

export const AuditModal: React.FC<AuditModalProps> = ({ open, defaultTier, onClose }) => {
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [phone, setPhone] = useState('')
  const [sector, setSector] = useState<string>(MARDIS_META.auditSectors[0])
  const [tier, setTier] = useState<string>(defaultTier || MARDIS_META.pricingTiers[0])
  const [bottleneck, setBottleneck] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [receipt, setReceipt] = useState<MardisQueryRecord | null>(null)

  useEffect(() => {
    if (open) {
      setTier(defaultTier || MARDIS_META.pricingTiers[0])
      setError(null)
    }
  }, [open, defaultTier])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !company.trim() || !phone.trim() || !bottleneck.trim()) {
      setError('Please complete all required fields so Yuvaraj and the team can prepare your audit.')
      return
    }

    const record: MardisQueryRecord = {
      ticketId: generateTicketId(),
      name: name.trim(),
      company: company.trim(),
      phone: phone.trim(),
      sector,
      tier,
      bottleneck: bottleneck.trim(),
      status: 'New',
      createdAt: new Date().toISOString(),
    }

    try {
      const existingRaw = localStorage.getItem('mardis_queries')
      const existing: MardisQueryRecord[] = existingRaw ? JSON.parse(existingRaw) : []
      const next = Array.isArray(existing) ? [record, ...existing] : [record]
      localStorage.setItem('mardis_queries', JSON.stringify(next))
    } catch {
      localStorage.setItem('mardis_queries', JSON.stringify([record]))
    }

    setError(null)
    setReceipt(record)
  }

  const handleResetAndClose = () => {
    setReceipt(null)
    setName('')
    setCompany('')
    setPhone('')
    setBottleneck('')
    setError(null)
    onClose()
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book 20-Minute Revenue Leak Audit"
      data-lenis-prevent
      className="fixed inset-0 z-[85] flex justify-end bg-black/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose()
      }}
    >
      <div className="relative w-full max-w-lg h-full bg-[#12100E] border-l border-white/12 text-white overflow-y-auto p-6 sm:p-8 flex flex-col justify-between shadow-[-24px_0_80px_rgba(0,0,0,0.75)]">
        <div>
          {/* Modal Header — MARDIS / 08 Official Copy */}
          <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <div className="font-telemetry text-[10px] uppercase tracking-[0.2em] text-[#F2541B]">
                {MARDIS_META.auditKicker}
              </div>
              <h2 className="font-display-exec text-2xl font-bold tracking-tight text-white mt-1.5 leading-snug">
                {MARDIS_META.auditHeadline}
              </h2>
              <p className="text-xs text-white/60 mt-2 leading-relaxed">
                {MARDIS_META.auditSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              aria-label="Close audit modal"
              className="shrink-0 w-9 h-9 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white hover:text-[#0C0A09] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {receipt ? (
            /* Confirmation Receipt View */
            <div className="mt-8 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-400/35 px-3.5 py-1.5 text-emerald-300 font-mono-tech text-xs">
                <CheckCircle2 className="w-4 h-4" />
                <span>AUDIT REQUEST LOGGED</span>
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-white">
                  We&apos;ve got your brief, {receipt.name}.
                </h3>
                <p className="text-sm text-white/65 mt-2 leading-relaxed">
                  Our team in Coimbatore will review your bottleneck and reach out on WhatsApp ({receipt.phone}) to lock in your 20-minute slot.
                </p>
              </div>

              <div className="rounded-2xl border border-white/12 bg-black/45 p-5 font-mono-tech text-xs space-y-3">
                <div className="flex justify-between border-b border-white/10 pb-2.5">
                  <span className="text-white/45">TICKET ID</span>
                  <span className="text-[#F59E6C] font-bold">{receipt.ticketId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/45">COMPANY</span>
                  <span className="text-white">{receipt.company}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/45">SECTOR</span>
                  <span className="text-white">{receipt.sector}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-white/45 shrink-0">TIER</span>
                  <span className="text-white text-right">{receipt.tier}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/45">STATUS</span>
                  <span className="text-emerald-400">{receipt.status}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full rounded-full bg-white text-[#0C0A09] font-bold text-sm py-3.5 hover:bg-white/90 transition-colors cursor-pointer"
              >
                Return to Portfolio
              </button>
            </div>
          ) : (
            /* Booking Form */
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {error && (
                <div className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="audit-name" className="block font-mono-tech text-[10px] uppercase tracking-wider text-white/60 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="audit-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Karthik Sundaram"
                    className="w-full rounded-xl bg-white/[0.04] border border-white/15 focus:border-[#C45B1A] focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-white/30"
                  />
                </div>
                <div>
                  <label htmlFor="audit-company" className="block font-mono-tech text-[10px] uppercase tracking-wider text-white/60 mb-1.5">
                    Company *
                  </label>
                  <input
                    id="audit-company"
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Apex CNC Works"
                    className="w-full rounded-xl bg-white/[0.04] border border-white/15 focus:border-[#C45B1A] focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-white/30"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="audit-phone" className="block font-mono-tech text-[10px] uppercase tracking-wider text-white/60 mb-1.5">
                  Phone / WhatsApp *
                </label>
                <input
                  id="audit-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98422 XXXXX"
                  className="w-full rounded-xl bg-white/[0.04] border border-white/15 focus:border-[#C45B1A] focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-white/30"
                />
              </div>

              <div>
                <label htmlFor="audit-sector" className="block font-telemetry text-[10px] uppercase tracking-wider text-white/60 mb-1.5">
                  Sector
                </label>
                <select
                  id="audit-sector"
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="w-full rounded-xl bg-[#1A1715] border border-white/15 focus:border-[#F2541B] focus:outline-none px-3.5 py-2.5 text-sm text-white"
                >
                  {MARDIS_META.auditSectors.map((item) => (
                    <option key={item} value={item} className="bg-[#1A1715] text-white">
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="audit-tier" className="block font-telemetry text-[10px] uppercase tracking-wider text-white/60 mb-1.5">
                  Engagement Interest
                </label>
                <select
                  id="audit-tier"
                  value={tier}
                  onChange={(e) => setTier(e.target.value)}
                  className="w-full rounded-xl bg-[#1A1715] border border-white/15 focus:border-[#F2541B] focus:outline-none px-3.5 py-2.5 text-sm text-white"
                >
                  {MARDIS_META.pricingTiers.map((t) => (
                    <option key={t} value={t} className="bg-[#1A1715] text-white">
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="audit-bottleneck" className="block font-mono-tech text-[10px] uppercase tracking-wider text-white/60 mb-1.5">
                  Biggest Revenue Bottleneck *
                </label>
                <textarea
                  id="audit-bottleneck"
                  rows={3}
                  required
                  value={bottleneck}
                  onChange={(e) => setBottleneck(e.target.value)}
                  placeholder="e.g. Leads come in on WhatsApp & IndiaMART, but quotes aren't followed up consistently..."
                  className="w-full rounded-xl bg-white/[0.04] border border-white/15 focus:border-[#C45B1A] focus:outline-none px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#F2541B] hover:bg-[#ff6630] text-white font-bold text-sm py-3.5 transition-transform active:scale-[0.99] cursor-pointer"
              >
                <span>Book the 20-Minute Audit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

        <div className="mt-8 pt-4 border-t border-white/10 flex items-center gap-2 font-telemetry text-[10px] text-white/50">
          <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
          <span>
            {MARDIS_META.brand} · {MARDIS_META.city} · {MARDIS_META.founder}, Founder
          </span>
        </div>
      </div>
    </div>
  )
}

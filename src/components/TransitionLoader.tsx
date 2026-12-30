import React, { useEffect, useRef } from 'react'
import { MardisEmblem } from './MardisLogo'

interface TransitionLoaderProps {
  visible: boolean
  accentColor: string
  label?: string
  onComplete: () => void
}

/**
 * Fullscreen ~0.85s preloader with concentric counter-rotating dotted rings
 * enclosing the white MARDIS geometric emblem. React Strict Mode safe.
 */
export const TransitionLoader: React.FC<TransitionLoaderProps> = ({
  visible,
  accentColor,
  label = 'LOADING SYSTEM ARCHITECTURE',
  onComplete,
}) => {
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  useEffect(() => {
    if (!visible) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const duration = prefersReduced ? 180 : 840
    const timer = window.setTimeout(() => {
      onCompleteRef.current()
    }, duration)
    return () => window.clearTimeout(timer)
  }, [visible])

  if (!visible) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#0C0A09]/96 backdrop-blur-md"
    >
      <div className="relative w-36 h-36 flex items-center justify-center">
        {/* Outer Clockwise Dotted Ring */}
        <svg
          viewBox="0 0 140 140"
          className="absolute inset-0 w-full h-full animate-ring-cw"
          aria-hidden="true"
        >
          <circle
            cx="70"
            cy="70"
            r="62"
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="2"
            strokeDasharray="2 7"
            strokeLinecap="round"
          />
        </svg>

        {/* Inner Counter-Clockwise Dotted Ring */}
        <svg
          viewBox="0 0 140 140"
          className="absolute inset-0 w-full h-full animate-ring-ccw"
          aria-hidden="true"
        >
          <circle
            cx="70"
            cy="70"
            r="46"
            fill="none"
            stroke={accentColor}
            strokeWidth="2.2"
            strokeDasharray="3 8"
            strokeLinecap="round"
          />
        </svg>

        {/* Center White MARDIS Emblem */}
        <MardisEmblem className="w-11 h-11 text-white relative z-10" accentColor={accentColor} />
      </div>

      <div className="mt-6 font-mono-tech text-[10px] tracking-[0.26em] uppercase text-white/60">
        {label}
      </div>
    </div>
  )
}

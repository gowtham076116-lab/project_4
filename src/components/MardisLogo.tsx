import React from 'react'

interface MardisEmblemProps {
  className?: string
  strokeColor?: string
  accentColor?: string
}

/**
 * Original MARDIS Business Solutions geometric chemistry/molecular node mark:
 * Four structural catalyst nodes linked in a precision M-lattice inside an open hex bond.
 */
export const MardisEmblem: React.FC<MardisEmblemProps> = ({
  className = 'w-7 h-7',
  strokeColor = 'currentColor',
  accentColor,
}) => {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer precision hexagonal bond ring (subtle broken facets) */}
      <path
        d="M20 3.5L34.2 11.7V28.3L20 36.5L5.8 28.3V11.7L20 3.5Z"
        stroke={strokeColor}
        strokeOpacity="0.32"
        strokeWidth="1.2"
      />
      {/* Molecular M-bridge bonds */}
      <path
        d="M11.5 28V13.5L20 21.5L28.5 13.5V28"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Central catalyst vertical valence */}
      <path
        d="M20 21.5V30.5"
        stroke={accentColor ?? strokeColor}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeOpacity={accentColor ? '1' : '0.75'}
      />
      {/* Molecular Nodes */}
      <circle cx="11.5" cy="13.5" r="2.3" fill={strokeColor} />
      <circle cx="28.5" cy="13.5" r="2.3" fill={strokeColor} />
      <circle cx="20" cy="21.5" r="2.6" fill={accentColor ?? strokeColor} />
      <circle cx="11.5" cy="28" r="1.9" fill={strokeColor} fillOpacity="0.85" />
      <circle cx="28.5" cy="28" r="1.9" fill={strokeColor} fillOpacity="0.85" />
    </svg>
  )
}

interface MardisWordmarkProps {
  compact?: boolean
  accentColor?: string
  className?: string
}

export const MardisWordmark: React.FC<MardisWordmarkProps> = ({
  compact = false,
  accentColor,
  className = '',
}) => {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <MardisEmblem className={compact ? 'w-6 h-6' : 'w-8 h-8'} accentColor={accentColor} />
      <span
        className={`font-extrabold tracking-[0.22em] text-white uppercase ${
          compact ? 'text-xs' : 'text-sm md:text-base'
        }`}
      >
        MARDIS
      </span>
    </div>
  )
}

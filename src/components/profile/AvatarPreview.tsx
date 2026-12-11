'use client'

import type { AvatarConfig } from '@/types'
import { DEFAULT_AVATAR_CONFIG } from '@/lib/avatar'
import { getJerseyById } from '@/lib/shop'

interface AvatarPreviewProps {
  config?: AvatarConfig | null
  size?: 'sm' | 'md' | 'lg'
}

export function AvatarPreview({ config, size = 'md' }: AvatarPreviewProps) {
  const c = config ?? DEFAULT_AVATAR_CONFIG
  const jersey = getJerseyById(c.jerseyId)
  const clipId = `shirt-clip-${c.jerseyId || 'plain'}-${size}`

  const sizeClass =
    size === 'sm'
      ? 'h-7 w-7 rounded-md'
      : size === 'lg'
        ? 'h-36 w-36 rounded-2xl'
        : 'h-12 w-12 rounded-xl'

  return (
    <div
      className={`relative shrink-0 overflow-hidden border border-[#141413]/15 dark:border-white/15 ${sizeClass}`}
      style={{ backgroundColor: c.bg }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="h-full w-full">
        <defs>
          <clipPath id={clipId}>
            <path d="M20 120 C24 90 42 82 60 82 C78 82 96 90 100 120 Z" />
          </clipPath>
        </defs>

        {/* Shoulders / Shirt or Equipped Brazilian Team Jersey */}
        <g clipPath={`url(#${clipId})`}>
          <rect
            x="18"
            y="80"
            width="84"
            height="42"
            fill={jersey ? jersey.primary : c.shirt}
          />
          {jersey?.pattern === 'horizontal-stripes' && (
            <>
              <rect x="18" y="88" width="84" height="7" fill={jersey.secondary} />
              <rect x="18" y="102" width="84" height="7" fill={jersey.secondary} />
              <rect x="18" y="116" width="84" height="7" fill={jersey.secondary} />
            </>
          )}
          {jersey?.pattern === 'vertical-stripes' && (
            <>
              <rect x="28" y="80" width="9" height="42" fill={jersey.secondary} />
              <rect x="46" y="80" width="9" height="42" fill={jersey.secondary} />
              <rect x="65" y="80" width="9" height="42" fill={jersey.secondary} />
              <rect x="83" y="80" width="9" height="42" fill={jersey.secondary} />
              {jersey.accent && (
                <>
                  <rect x="37" y="80" width="2" height="42" fill={jersey.accent} />
                  <rect x="55" y="80" width="2" height="42" fill={jersey.accent} />
                  <rect x="74" y="80" width="2" height="42" fill={jersey.accent} />
                </>
              )}
            </>
          )}
          {jersey?.pattern === 'tricolor-band' && (
            <>
              <rect x="18" y="96" width="84" height="7" fill={jersey.secondary} />
              {jersey.accent && (
                <rect x="18" y="105" width="84" height="7" fill={jersey.accent} />
              )}
            </>
          )}
          {jersey?.pattern === 'diagonal-sash' && (
            <polygon
              points="22,82 42,82 96,120 76,120"
              fill={jersey.secondary}
            />
          )}
          {jersey?.pattern === 'solid-trim' && (
            <path
              d="M44 82 Q60 95 76 82"
              fill="none"
              stroke={jersey.secondary}
              strokeWidth="4"
            />
          )}
        </g>

        {/* Neck */}
        <rect x="51" y="70" width="18" height="16" rx="6" fill={c.skin} />

        {/* Hair Back (for medium hair) */}
        {c.hair === 'medium' && (
          <path
            d="M32 54 C30 30 45 20 60 20 C75 20 90 30 88 54 L88 76 C82 78 76 74 76 66 L44 66 C44 74 38 78 32 76 Z"
            fill="#1E1C1A"
          />
        )}

        {/* Head */}
        <rect x="37" y="28" width="46" height="50" rx="22" fill={c.skin} />

        {/* Hair Top */}
        {c.hair === 'short' && (
          <path
            d="M36 46 C36 28 47 22 60 22 C73 22 84 28 84 46 C77 37 69 34 60 34 C51 34 43 37 36 46 Z"
            fill="#1E1C1A"
          />
        )}
        {c.hair === 'medium' && (
          <path
            d="M35 47 C36 26 48 20 60 20 C72 20 84 26 85 47 C76 37 68 35 60 35 C52 35 44 37 35 47 Z"
            fill="#1E1C1A"
          />
        )}

        {/* Eyes */}
        <circle cx="50" cy="53" r="3" fill="#141413" />
        <circle cx="70" cy="53" r="3" fill="#141413" />

        {/* Subtle Smile */}
        <path
          d="M52 65 Q60 70 68 65"
          fill="none"
          stroke="#141413"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Accessory: Simple Glasses */}
        {c.accessory === 'glasses' && (
          <g stroke="#141413" strokeWidth="2.2" fill="rgba(255,255,255,0.22)">
            <rect x="41" y="46" width="16" height="12" rx="4" />
            <rect x="63" y="46" width="16" height="12" rx="4" />
            <line x1="57" y1="52" x2="63" y2="52" />
          </g>
        )}
      </svg>
    </div>
  )
}

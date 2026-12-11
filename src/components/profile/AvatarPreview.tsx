'use client'

import { useId } from 'react'
import type { AvatarConfig } from '@/types'
import { DEFAULT_AVATAR_CONFIG } from '@/lib/avatar'
import { getJerseyById } from '@/lib/shop'

interface AvatarPreviewProps {
  config?: AvatarConfig | null
  size?: 'sm' | 'md' | 'lg'
}

function getFrameClasses(frameId?: string | null): string {
  switch (frameId) {
    case 'frame-gold':
      return 'ring-2 ring-amber-400 border-amber-500 shadow-[0_0_14px_rgba(245,158,11,0.45)]'
    case 'frame-cyber':
      return 'ring-2 ring-cyan-400 border-violet-500 shadow-[0_0_14px_rgba(6,182,212,0.45)]'
    case 'frame-terminal':
      return 'ring-2 ring-emerald-400 border-emerald-600 shadow-[0_0_12px_rgba(34,197,94,0.4)]'
    case 'frame-editorial':
      return 'ring-2 ring-[#D9381E] border-[#EE4B2B] shadow-[0_0_12px_rgba(217,56,30,0.4)]'
    default:
      return 'border-[#141413]/15 dark:border-white/15'
  }
}

export function AvatarPreview({ config, size = 'md' }: AvatarPreviewProps) {
  const c = { ...DEFAULT_AVATAR_CONFIG, ...(config ?? {}) }
  const jersey = getJerseyById(c.jerseyId)
  const uid = useId()
  const clipId = `shirt-clip-${uid}`

  const hairColor = c.hairColor || '#1E1C1A'
  const faceShape = c.faceShape || 'oval'
  const eyes = c.eyes || 'classic'
  const eyebrows = c.eyebrows || 'classic'
  const mouth = c.mouth || 'smile'
  const facialHair = c.facialHair || 'none'
  const shopAcc = c.shopAccessoryId ?? null
  const pet = c.petId ?? null

  const sizeClass =
    size === 'sm'
      ? 'h-7 w-7 rounded-md'
      : size === 'lg'
        ? 'h-36 w-36 rounded-2xl'
        : 'h-12 w-12 rounded-xl'

  const headRx = faceShape === 'square' ? 12 : faceShape === 'round' ? 25 : 22
  const headWidth = faceShape === 'round' ? 48 : 46
  const headX = faceShape === 'round' ? 36 : 37

  return (
    <div
      className={`relative shrink-0 overflow-hidden border ${getFrameClasses(c.frameId)} ${sizeClass}`}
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

        {/* Hair Back */}
        {c.hair === 'medium' && (
          <path
            d="M32 54 C30 30 45 20 60 20 C75 20 90 30 88 54 L88 76 C82 78 76 74 76 66 L44 66 C44 74 38 78 32 76 Z"
            fill={hairColor}
          />
        )}
        {c.hair === 'curly' && (
          <g fill={hairColor}>
            <circle cx="36" cy="40" r="10" />
            <circle cx="84" cy="40" r="10" />
            <circle cx="34" cy="54" r="8" />
            <circle cx="86" cy="54" r="8" />
            <circle cx="46" cy="28" r="11" />
            <circle cx="60" cy="24" r="12" />
            <circle cx="74" cy="28" r="11" />
          </g>
        )}
        {c.hair === 'bun' && (
          <circle cx="60" cy="17" r="11" fill={hairColor} />
        )}

        {/* Head */}
        <rect
          x={headX}
          y="28"
          width={headWidth}
          height="50"
          rx={headRx}
          fill={c.skin}
        />

        {/* Hair Top */}
        {c.hair === 'short' && (
          <path
            d="M36 46 C36 28 47 22 60 22 C73 22 84 28 84 46 C77 37 69 34 60 34 C51 34 43 37 36 46 Z"
            fill={hairColor}
          />
        )}
        {(c.hair === 'medium' || c.hair === 'bun') && (
          <path
            d="M35 47 C36 26 48 20 60 20 C72 20 84 26 85 47 C76 37 68 35 60 35 C52 35 44 37 35 47 Z"
            fill={hairColor}
          />
        )}
        {c.hair === 'spiky' && (
          <path
            d="M36 44 L40 24 L49 32 L57 18 L64 30 L74 20 L80 33 L84 44 C76 36 68 34 60 34 C52 34 44 36 36 44 Z"
            fill={hairColor}
          />
        )}

        {/* Eyebrows */}
        {eyebrows === 'classic' && (
          <g stroke={hairColor} strokeWidth="2.2" strokeLinecap="round" fill="none">
            <path d="M44 46 Q50 44 55 46" />
            <path d="M65 46 Q70 44 76 46" />
          </g>
        )}
        {eyebrows === 'arched' && (
          <g stroke={hairColor} strokeWidth="2.2" strokeLinecap="round" fill="none">
            <path d="M44 47 Q50 42 55 46" />
            <path d="M65 46 Q70 42 76 47" />
          </g>
        )}
        {eyebrows === 'bold' && (
          <g stroke={hairColor} strokeWidth="3.4" strokeLinecap="round" fill="none">
            <line x1="44" y1="45" x2="55" y2="46" />
            <line x1="65" y1="46" x2="76" y2="45" />
          </g>
        )}
        {eyebrows === 'relaxed' && (
          <g stroke={hairColor} strokeWidth="1.8" strokeLinecap="round" fill="none">
            <line x1="45" y1="46" x2="54" y2="46" />
            <line x1="66" y1="46" x2="75" y2="46" />
          </g>
        )}

        {/* Eyes */}
        {eyes === 'classic' && (
          <>
            <circle cx="50" cy="53" r="3" fill="#141413" />
            <circle cx="70" cy="53" r="3" fill="#141413" />
          </>
        )}
        {eyes === 'sparkle' && (
          <>
            <circle cx="50" cy="53" r="3.6" fill="#141413" />
            <circle cx="48.8" cy="51.8" r="1.2" fill="#FFFFFF" />
            <circle cx="70" cy="53" r="3.6" fill="#141413" />
            <circle cx="68.8" cy="51.8" r="1.2" fill="#FFFFFF" />
          </>
        )}
        {eyes === 'focused' && (
          <>
            <rect x="46" y="51.5" width="8" height="3.2" rx="1.6" fill="#141413" />
            <rect x="66" y="51.5" width="8" height="3.2" rx="1.6" fill="#141413" />
          </>
        )}
        {eyes === 'happy' && (
          <g stroke="#141413" strokeWidth="2.4" strokeLinecap="round" fill="none">
            <path d="M46 54 Q50 49 54 54" />
            <path d="M66 54 Q70 49 74 54" />
          </g>
        )}

        {/* Freckles */}
        {c.freckles && (
          <g fill="#8C4F32" opacity="0.55">
            <circle cx="44" cy="59" r="1" />
            <circle cx="47" cy="60.5" r="1" />
            <circle cx="43" cy="61.5" r="0.9" />
            <circle cx="76" cy="59" r="1" />
            <circle cx="73" cy="60.5" r="1" />
            <circle cx="77" cy="61.5" r="0.9" />
          </g>
        )}

        {/* Facial Hair */}
        {facialHair === 'stubble' && (
          <path
            d="M39 60 C39 74 49 79 60 79 C71 79 81 74 81 60 L78 60 C77 70 69 74 60 74 C51 74 43 70 42 60 Z"
            fill={hairColor}
            opacity="0.32"
          />
        )}
        {facialHair === 'goatee' && (
          <path
            d="M52 69 Q60 80 68 69 L66 76 Q60 80 54 76 Z"
            fill={hairColor}
            opacity="0.85"
          />
        )}
        {facialHair === 'mustache' && (
          <path
            d="M50 63 Q55 60 60 62 Q65 60 70 63 Q65 65 60 64 Q55 65 50 63 Z"
            fill={hairColor}
          />
        )}

        {/* Mouth */}
        {mouth === 'smile' && (
          <path
            d="M52 65 Q60 71 68 65"
            fill="none"
            stroke="#141413"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        )}
        {mouth === 'confident' && (
          <path
            d="M53 66 Q61 68 68 63"
            fill="none"
            stroke="#141413"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        )}
        {mouth === 'neutral' && (
          <line
            x1="53"
            y1="66"
            x2="67"
            y2="66"
            stroke="#141413"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        )}
        {mouth === 'surprised' && (
          <circle cx="60" cy="66" r="3.4" fill="#141413" />
        )}

        {/* Basic free accessory: Simple Glasses (only if no shop glasses/visor) */}
        {c.accessory === 'glasses' &&
          shopAcc !== 'acc-pixel-glasses' &&
          shopAcc !== 'acc-aviator' &&
          shopAcc !== 'acc-vr-visor' && (
            <g stroke="#141413" strokeWidth="2.2" fill="rgba(255,255,255,0.22)">
              <rect x="41" y="46" width="16" height="12" rx="4" />
              <rect x="63" y="46" width="16" height="12" rx="4" />
              <line x1="57" y1="52" x2="63" y2="52" />
            </g>
          )}

        {/* SHOP ACCESSORIES */}
        {shopAcc === 'acc-pixel-glasses' && (
          <g>
            <rect x="39" y="48" width="19" height="8" fill="#141413" />
            <rect x="62" y="48" width="19" height="8" fill="#141413" />
            <rect x="58" y="49" width="4" height="3" fill="#141413" />
            <rect x="42" y="50" width="3" height="3" fill="#FFFFFF" />
            <rect x="47" y="50" width="3" height="3" fill="#FFFFFF" />
            <rect x="65" y="50" width="3" height="3" fill="#FFFFFF" />
            <rect x="70" y="50" width="3" height="3" fill="#FFFFFF" />
          </g>
        )}
        {shopAcc === 'acc-aviator' && (
          <g stroke="#D97706" strokeWidth="2" fill="rgba(15,23,42,0.78)">
            <path d="M40 48 H57 V54 C57 59 42 60 40 54 Z" />
            <path d="M63 48 H80 V54 C78 60 63 59 63 54 Z" />
            <line x1="57" y1="50" x2="63" y2="50" />
          </g>
        )}
        {shopAcc === 'acc-vr-visor' && (
          <g>
            <rect
              x="36"
              y="44"
              width="48"
              height="16"
              rx="6"
              fill="#0F172A"
              stroke="#06B6D4"
              strokeWidth="2"
            />
            <rect x="42" y="49" width="36" height="5" rx="2.5" fill="#22D3EE" />
          </g>
        )}
        {shopAcc === 'acc-headset' && (
          <g>
            <path
              d="M34 52 C34 22 86 22 86 52"
              fill="none"
              stroke="#18181B"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <rect x="29" y="46" width="9" height="17" rx="4" fill="#18181B" />
            <rect x="82" y="46" width="9" height="17" rx="4" fill="#18181B" />
            <circle cx="33.5" cy="54.5" r="2.2" fill="#D9381E" />
            <circle cx="86.5" cy="54.5" r="2.2" fill="#D9381E" />
          </g>
        )}
        {shopAcc === 'acc-dev-cap' && (
          <g>
            <path
              d="M35 38 C36 22 84 22 85 38 Z"
              fill="#141413"
            />
            <rect x="33" y="35" width="58" height="5" rx="2.5" fill="#141413" />
            <rect x="53" y="29" width="14" height="3.5" rx="1.5" fill="#D9381E" />
          </g>
        )}
        {shopAcc === 'acc-ninja-band' && (
          <g>
            <rect x="36" y="36" width="48" height="6" rx="2" fill="#DC2626" />
            <rect x="53" y="37" width="14" height="4" rx="1" fill="#FDE047" />
          </g>
        )}

        {/* SHOP PETS (bottom-right companion badge) */}
        {pet === 'pet-rubber-duck' && (
          <g transform="translate(82 86)">
            <circle cx="15" cy="18" r="10" fill="#FACC15" />
            <circle cx="13" cy="9" r="6.5" fill="#FACC15" />
            <circle cx="11" cy="8" r="1.3" fill="#141413" />
            <path d="M5 10 L9 8.5 L9 11.5 Z" fill="#EA580C" />
          </g>
        )}
        {pet === 'pet-pixel-cat' && (
          <g transform="translate(82 86)">
            <polygon points="8,10 11,3 14,10" fill="#F97316" />
            <polygon points="18,10 21,3 24,10" fill="#F97316" />
            <rect x="7" y="9" width="18" height="15" rx="5" fill="#F97316" />
            <circle cx="12.5" cy="15" r="1.5" fill="#141413" />
            <circle cx="19.5" cy="15" r="1.5" fill="#141413" />
            <polygon points="15,18 17,18 16,19.5" fill="#FFF7ED" />
          </g>
        )}
        {pet === 'pet-mini-bot' && (
          <g transform="translate(82 86)">
            <line x1="16" y1="3" x2="16" y2="8" stroke="#0F172A" strokeWidth="2" />
            <circle cx="16" cy="3" r="2" fill="#38BDF8" />
            <rect x="6" y="8" width="20" height="16" rx="4" fill="#0F172A" />
            <rect x="9" y="12" width="14" height="6" rx="2" fill="#38BDF8" />
            <circle cx="13" cy="15" r="1.2" fill="#0F172A" />
            <circle cx="19" cy="15" r="1.2" fill="#0F172A" />
          </g>
        )}
        {pet === 'pet-coffee' && (
          <g transform="translate(84 88)">
            <path d="M8 6 Q9 2 11 4" stroke="#FFFFFF" strokeWidth="1.6" fill="none" strokeLinecap="round" />
            <path d="M14 6 Q15 2 17 4" stroke="#FFFFFF" strokeWidth="1.6" fill="none" strokeLinecap="round" />
            <rect x="5" y="8" width="15" height="14" rx="3" fill="#F5F5F4" stroke="#78350F" strokeWidth="2" />
            <path d="M20 11 C24 11 24 18 20 18" fill="none" stroke="#78350F" strokeWidth="2" />
            <rect x="7" y="10" width="11" height="4" fill="#78350F" />
          </g>
        )}
      </svg>
    </div>
  )
}

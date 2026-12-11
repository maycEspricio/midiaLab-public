import type { AvatarConfig } from '@/types'
import { getJerseyById } from './shop'

export const AVATAR_BG_OPTIONS = [
  { id: '#E8E6DF', label: 'Papel' },
  { id: '#334155', label: 'Ardósia' },
  { id: '#C2410C', label: 'Terracota' },
  { id: '#166534', label: 'Floresta' },
] as const

export const AVATAR_SKIN_OPTIONS = [
  { id: '#F3D2B3', label: 'Claro' },
  { id: '#DFAC82', label: 'Médio claro' },
  { id: '#B67B52', label: 'Médio escuro' },
  { id: '#6E4229', label: 'Escuro' },
] as const

export const AVATAR_HAIR_OPTIONS: { id: AvatarConfig['hair']; label: string }[] =
  [
    { id: 'short', label: 'Curto' },
    { id: 'medium', label: 'Médio' },
    { id: 'none', label: 'Careca' },
  ]

export const AVATAR_SHIRT_OPTIONS = [
  { id: '#141413', label: 'Carvão' },
  { id: '#F4F3EE', label: 'Off-white' },
  { id: '#1D4ED8', label: 'Azul' },
  { id: '#D9381E', label: 'Vermelhão' },
] as const

export const AVATAR_ACCESSORY_OPTIONS: {
  id: AvatarConfig['accessory']
  label: string
}[] = [
  { id: 'none', label: 'Nenhum' },
  { id: 'glasses', label: 'Óculos' },
]

export const DEFAULT_AVATAR_CONFIG: AvatarConfig = {
  bg: '#E8E6DF',
  skin: '#DFAC82',
  hair: 'short',
  shirt: '#141413',
  accessory: 'none',
}

export function sanitizeAvatarConfig(input: unknown): AvatarConfig {
  if (!input || typeof input !== 'object') return DEFAULT_AVATAR_CONFIG
  const obj = input as Partial<AvatarConfig>

  const validBg = AVATAR_BG_OPTIONS.some((o) => o.id === obj.bg)
    ? obj.bg!
    : DEFAULT_AVATAR_CONFIG.bg
  const validSkin = AVATAR_SKIN_OPTIONS.some((o) => o.id === obj.skin)
    ? obj.skin!
    : DEFAULT_AVATAR_CONFIG.skin
  const validHair = AVATAR_HAIR_OPTIONS.some((o) => o.id === obj.hair)
    ? obj.hair!
    : DEFAULT_AVATAR_CONFIG.hair
  const validShirt = AVATAR_SHIRT_OPTIONS.some((o) => o.id === obj.shirt)
    ? obj.shirt!
    : DEFAULT_AVATAR_CONFIG.shirt
  const validAcc = AVATAR_ACCESSORY_OPTIONS.some((o) => o.id === obj.accessory)
    ? obj.accessory!
    : DEFAULT_AVATAR_CONFIG.accessory

  const validJersey =
    typeof obj.jerseyId === 'string' && getJerseyById(obj.jerseyId)
      ? obj.jerseyId
      : null

  return {
    bg: validBg,
    skin: validSkin,
    hair: validHair,
    shirt: validShirt,
    accessory: validAcc,
    jerseyId: validJersey,
  }
}

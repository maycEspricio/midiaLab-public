import type { AvatarConfig } from '@/types'
import { getShopItemById } from './shop'

export const AVATAR_BG_OPTIONS = [
  { id: '#E8E6DF', label: 'Papel' },
  { id: '#334155', label: 'Ardósia' },
  { id: '#C2410C', label: 'Terracota' },
  { id: '#166534', label: 'Floresta' },
  { id: '#1E3A8A', label: 'Cobalto' },
  { id: '#581C87', label: 'Violeta' },
  { id: '#0F172A', label: 'Noturno' },
  { id: '#FEF3C7', label: 'Creme' },
] as const

export const AVATAR_SKIN_OPTIONS = [
  { id: '#FBE0C8', label: 'Muito claro' },
  { id: '#F3D2B3', label: 'Claro' },
  { id: '#DFAC82', label: 'Médio claro' },
  { id: '#C88D60', label: 'Bronze' },
  { id: '#9B623E', label: 'Médio escuro' },
  { id: '#6E4229', label: 'Escuro' },
] as const

export const AVATAR_HAIR_OPTIONS: { id: AvatarConfig['hair']; label: string }[] =
  [
    { id: 'short', label: 'Curto' },
    { id: 'medium', label: 'Médio' },
    { id: 'curly', label: 'Cacheado' },
    { id: 'spiky', label: 'Arrepiado' },
    { id: 'bun', label: 'Coque' },
    { id: 'none', label: 'Careca' },
  ]

export const AVATAR_HAIR_COLOR_OPTIONS = [
  { id: '#1E1C1A', label: 'Preto' },
  { id: '#4A2C1D', label: 'Castanho' },
  { id: '#B45309', label: 'Loiro escuro' },
  { id: '#D97706', label: 'Loiro' },
  { id: '#991B1B', label: 'Ruivo' },
  { id: '#64748B', label: 'Grisalho' },
] as const

export const AVATAR_FACE_SHAPE_OPTIONS: {
  id: NonNullable<AvatarConfig['faceShape']>
  label: string
}[] = [
  { id: 'oval', label: 'Oval' },
  { id: 'round', label: 'Redondo' },
  { id: 'square', label: 'Quadrado' },
]

export const AVATAR_EYE_OPTIONS: {
  id: NonNullable<AvatarConfig['eyes']>
  label: string
}[] = [
  { id: 'classic', label: 'Clássico' },
  { id: 'sparkle', label: 'Brilhante' },
  { id: 'focused', label: 'Focado' },
  { id: 'happy', label: 'Sorridente' },
]

export const AVATAR_EYEBROW_OPTIONS: {
  id: NonNullable<AvatarConfig['eyebrows']>
  label: string
}[] = [
  { id: 'classic', label: 'Clássica' },
  { id: 'arched', label: 'Arqueada' },
  { id: 'bold', label: 'Grossa' },
  { id: 'relaxed', label: 'Suave' },
]

export const AVATAR_MOUTH_OPTIONS: {
  id: NonNullable<AvatarConfig['mouth']>
  label: string
}[] = [
  { id: 'smile', label: 'Sorriso' },
  { id: 'confident', label: 'Confiante' },
  { id: 'neutral', label: 'Neutro' },
  { id: 'surprised', label: 'Surpreso' },
]

export const AVATAR_FACIAL_HAIR_OPTIONS: {
  id: NonNullable<AvatarConfig['facialHair']>
  label: string
}[] = [
  { id: 'none', label: 'Nenhuma' },
  { id: 'stubble', label: 'Barba curta' },
  { id: 'goatee', label: 'Cavanhaque' },
  { id: 'mustache', label: 'Bigode' },
]

export const AVATAR_SHIRT_OPTIONS = [
  { id: '#141413', label: 'Carvão' },
  { id: '#F4F3EE', label: 'Off-white' },
  { id: '#1D4ED8', label: 'Azul' },
  { id: '#D9381E', label: 'Vermelhão' },
  { id: '#0F766E', label: 'Petróleo' },
  { id: '#7C3AED', label: 'Roxo' },
] as const

export const AVATAR_ACCESSORY_OPTIONS: {
  id: AvatarConfig['accessory']
  label: string
}[] = [
  { id: 'none', label: 'Nenhum' },
  { id: 'glasses', label: 'Óculos básico' },
]

export const DEFAULT_AVATAR_CONFIG: AvatarConfig = {
  bg: '#E8E6DF',
  skin: '#DFAC82',
  hair: 'short',
  hairColor: '#1E1C1A',
  faceShape: 'oval',
  eyes: 'classic',
  eyebrows: 'classic',
  mouth: 'smile',
  facialHair: 'none',
  freckles: false,
  shirt: '#141413',
  accessory: 'none',
  jerseyId: null,
  shopAccessoryId: null,
  petId: null,
  frameId: null,
  titleId: null,
}

function validShopSlot(
  id: unknown,
  expectedCategory: 'jersey' | 'accessory' | 'pet' | 'frame' | 'title'
): string | null {
  if (typeof id !== 'string') return null
  const found = getShopItemById(id)
  return found && found.category === expectedCategory ? id : null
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
  const validHairColor = AVATAR_HAIR_COLOR_OPTIONS.some(
    (o) => o.id === obj.hairColor
  )
    ? obj.hairColor!
    : DEFAULT_AVATAR_CONFIG.hairColor
  const validFaceShape = AVATAR_FACE_SHAPE_OPTIONS.some(
    (o) => o.id === obj.faceShape
  )
    ? obj.faceShape!
    : DEFAULT_AVATAR_CONFIG.faceShape
  const validEyes = AVATAR_EYE_OPTIONS.some((o) => o.id === obj.eyes)
    ? obj.eyes!
    : DEFAULT_AVATAR_CONFIG.eyes
  const validEyebrows = AVATAR_EYEBROW_OPTIONS.some(
    (o) => o.id === obj.eyebrows
  )
    ? obj.eyebrows!
    : DEFAULT_AVATAR_CONFIG.eyebrows
  const validMouth = AVATAR_MOUTH_OPTIONS.some((o) => o.id === obj.mouth)
    ? obj.mouth!
    : DEFAULT_AVATAR_CONFIG.mouth
  const validFacialHair = AVATAR_FACIAL_HAIR_OPTIONS.some(
    (o) => o.id === obj.facialHair
  )
    ? obj.facialHair!
    : DEFAULT_AVATAR_CONFIG.facialHair
  const validShirt = AVATAR_SHIRT_OPTIONS.some((o) => o.id === obj.shirt)
    ? obj.shirt!
    : DEFAULT_AVATAR_CONFIG.shirt
  const validAcc = AVATAR_ACCESSORY_OPTIONS.some((o) => o.id === obj.accessory)
    ? obj.accessory!
    : DEFAULT_AVATAR_CONFIG.accessory

  return {
    bg: validBg,
    skin: validSkin,
    hair: validHair,
    hairColor: validHairColor,
    faceShape: validFaceShape,
    eyes: validEyes,
    eyebrows: validEyebrows,
    mouth: validMouth,
    facialHair: validFacialHair,
    freckles: Boolean(obj.freckles),
    shirt: validShirt,
    accessory: validAcc,
    jerseyId: validShopSlot(obj.jerseyId, 'jersey'),
    shopAccessoryId: validShopSlot(obj.shopAccessoryId, 'accessory'),
    petId: validShopSlot(obj.petId, 'pet'),
    frameId: validShopSlot(obj.frameId, 'frame'),
    titleId: validShopSlot(obj.titleId, 'title'),
  }
}

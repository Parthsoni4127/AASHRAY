export type RoomFocus = 'exterior' | 'overview' | 'living' | 'bedroom' | 'kitchen'
export type TvPanelStyle = 'walnut' | 'marble' | 'ivory' | 'charcoal'
export type LightingPreset = 'sunset' | 'dawn' | 'city' | 'apartment'

export interface Home3DCustomization {
  curtainColor: string
  curtainsOpen: boolean
  bedsheetColor: string
  tvPanelStyle: TvPanelStyle
  wallColor: string
  sofaColor: string
  roofOpen: boolean
  mainDoorOpen: boolean
  bedroomDoorOpen: boolean
  kitchenDoorOpen: boolean
  kitchenCabinetsOpen: boolean
  lightingPreset: LightingPreset
  sourcePhotoName?: string
  detectedStyle?: string
  dimensionsLabel?: string
  photoSummary?: string
}

export const DEFAULT_HOME_3D_CONFIG: Home3DCustomization = {
  curtainColor: '#F5EFE2',
  curtainsOpen: false,
  bedsheetColor: '#EAE4D7',
  tvPanelStyle: 'walnut',
  wallColor: '#F7F3EA',
  sofaColor: '#1E463A',
  roofOpen: true,
  mainDoorOpen: false,
  bedroomDoorOpen: false,
  kitchenDoorOpen: false,
  kitchenCabinetsOpen: false,
  lightingPreset: 'sunset',
}

export const CURTAIN_SWATCHES = [
  { label: 'Ivory Linen', value: '#F5EFE2' },
  { label: 'Champagne Silk', value: '#D6B882' },
  { label: 'Forest Velvet', value: '#1D4D3F' },
  { label: 'Warm Taupe', value: '#9A8B7A' },
  { label: 'Charcoal Sheer', value: '#353B38' },
]

export const BEDSHEET_SWATCHES = [
  { label: 'Crisp Ivory', value: '#EAE4D7' },
  { label: 'Champagne Gold', value: '#C5A46D' },
  { label: 'Sage Green', value: '#4D7C6A' },
  { label: 'Terracotta', value: '#A85D44' },
  { label: 'Midnight Slate', value: '#2B3A4A' },
]

export const TV_PANEL_STYLES: { id: TvPanelStyle; label: string; color: string; accent: string }[] = [
  { id: 'walnut', label: 'Fluted Walnut', color: '#6E4726', accent: '#C5A46D' },
  { id: 'marble', label: 'Dark Marble + LED', color: '#222826', accent: '#FFE29A' },
  { id: 'ivory', label: 'Minimalist Ivory', color: '#E8E2D4', accent: '#C5A46D' },
  { id: 'charcoal', label: 'Charcoal Slate', color: '#2F3532', accent: '#D8B979' },
]

export const SOFA_SWATCHES = [
  { label: 'Forest Boucle', value: '#1E463A' },
  { label: 'Oat Linen', value: '#DDD3C2' },
  { label: 'Cognac Tan', value: '#8F5632' },
  { label: 'Charcoal Wool', value: '#2F3432' },
]

export const WALL_SWATCHES = [
  { label: 'Warm Ivory', value: '#F7F3EA' },
  { label: 'Soft Sand', value: '#EBE2D0' },
  { label: 'Sage Mist', value: '#DCE5DF' },
  { label: 'Gallery Slate', value: '#343D39' },
]

const GENERATED_3D_KEY = 'aashray_generated_3d_config'

export function saveGeneratedHome3D(config: Home3DCustomization): void {
  try {
    localStorage.setItem(GENERATED_3D_KEY, JSON.stringify(config))
  } catch {
    // Ignore storage issues
  }
}

export function loadGeneratedHome3D(): Home3DCustomization | null {
  try {
    const raw = localStorage.getItem(GENERATED_3D_KEY)
    if (!raw) return null
    return { ...DEFAULT_HOME_3D_CONFIG, ...JSON.parse(raw) }
  } catch {
    return null
  }
}

export function clearGeneratedHome3D(): void {
  try {
    localStorage.removeItem(GENERATED_3D_KEY)
  } catch {
    // Ignore
  }
}

function rgbToHex(r: number, g: number, b: number): string {
  return (
    '#' +
    [r, g, b]
      .map((x) => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0'))
      .join('')
  )
}

/**
 * Samples an uploaded photo in-browser to extract dominant tone, brightness,
 * and warmth, then builds a parametric 3D Home configuration aligned with the
 * user's selected style, property type, and room dimensions.
 */
export async function analyzePhotoForHome3D(params: {
  imageUrl?: string
  fileName?: string
  style?: string
  roomType?: string
  propertyType?: string
  dimensions?: string
}): Promise<{ config: Home3DCustomization; brightness: number; warmth: number; sampledHex: string }> {
  const { imageUrl, fileName, style = 'Modern', roomType = 'Living Room', dimensions } = params

  let brightness = 155
  let warmth = 18
  let sampledHex = '#D7CEBE'

  if (imageUrl) {
    try {
      const img = new Image()
      img.crossOrigin = 'anonymous'
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve()
        img.onerror = () => reject(new Error('Image load failed'))
        img.src = imageUrl
      })

      const canvas = document.createElement('canvas')
      canvas.width = 48
      canvas.height = 48
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.drawImage(img, 0, 0, 48, 48)
        const data = ctx.getImageData(0, 0, 48, 48).data
        let rSum = 0
        let gSum = 0
        let bSum = 0
        const count = data.length / 4
        for (let i = 0; i < data.length; i += 4) {
          rSum += data[i]
          gSum += data[i + 1]
          bSum += data[i + 2]
        }
        const rAvg = rSum / count
        const gAvg = gSum / count
        const bAvg = bSum / count
        brightness = 0.299 * rAvg + 0.587 * gAvg + 0.114 * bAvg
        warmth = rAvg - bAvg
        sampledHex = rgbToHex(rAvg, gAvg, bAvg)
      }
    } catch {
      // Fallback gracefully if file is video or unreadable by canvas
    }
  }

  const lowerStyle = style.toLowerCase()
  const lowerRoom = roomType.toLowerCase()

  let wallColor = brightness < 105 ? '#EAE2D3' : '#F7F3EA'
  let curtainColor = warmth > 15 ? '#D6B882' : '#F5EFE2'
  let bedsheetColor = '#EAE4D7'
  let sofaColor = '#1E463A'
  let tvPanelStyle: TvPanelStyle = 'walnut'
  let lightingPreset: LightingPreset = brightness < 110 ? 'sunset' : 'dawn'

  if (lowerStyle.includes('luxury') || lowerStyle.includes('contemporary')) {
    tvPanelStyle = 'marble'
    curtainColor = '#D6B882'
    bedsheetColor = '#C5A46D'
    sofaColor = '#2F3432'
  } else if (lowerStyle.includes('japandi') || lowerStyle.includes('scandinavian')) {
    tvPanelStyle = 'walnut'
    wallColor = '#F7F3EA'
    curtainColor = '#F5EFE2'
    bedsheetColor = '#EAE4D7'
    sofaColor = '#DDD3C2'
  } else if (lowerStyle.includes('industrial')) {
    tvPanelStyle = 'charcoal'
    wallColor = '#343D39'
    curtainColor = '#353B38'
    bedsheetColor = '#2B3A4A'
    sofaColor = '#8F5632'
  } else if (lowerStyle.includes('traditional') || lowerStyle.includes('mediterranean')) {
    tvPanelStyle = 'walnut'
    wallColor = '#EBE2D0'
    curtainColor = '#9A8B7A'
    bedsheetColor = '#A85D44'
    sofaColor = '#8F5632'
  } else if (lowerStyle.includes('minimalist')) {
    tvPanelStyle = 'ivory'
    wallColor = '#F7F3EA'
    curtainColor = '#F5EFE2'
    bedsheetColor = '#4D7C6A'
    sofaColor = '#1E463A'
  }

  const isBedroom = lowerRoom.includes('bedroom')
  const isKitchen = lowerRoom.includes('kitchen') || lowerRoom.includes('dining')
  const isExterior = lowerRoom.includes('exterior') || lowerRoom.includes('facade')

  const config: Home3DCustomization = {
    curtainColor,
    curtainsOpen: isBedroom || brightness > 130,
    bedsheetColor,
    tvPanelStyle,
    wallColor,
    sofaColor,
    roofOpen: !isExterior,
    mainDoorOpen: !isExterior,
    bedroomDoorOpen: isBedroom,
    kitchenDoorOpen: isKitchen,
    kitchenCabinetsOpen: isKitchen,
    lightingPreset,
    sourcePhotoName: fileName,
    detectedStyle: style,
    dimensionsLabel: dimensions || 'Standard 2BHK Layout',
    photoSummary: `Sampled tone ${sampledHex} (${brightness > 130 ? 'bright' : 'warm/moody'} lighting) -> mapped to ${style} palette`,
  }

  return { config, brightness, warmth, sampledHex }
}

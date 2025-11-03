import type { RGBValue, SliderId } from '@/src/lib/dmx/types';

/**
 * Converte valores RGB de 0-255 para string hex
 */
export function rgbToHex(rgb: RGBValue): string {
  const toHex = (value: number) => {
    const hex = Math.round(Math.max(0, Math.min(255, value))).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  return `#${toHex(rgb.r)}${toHex(rgb.g)}${toHex(rgb.b)}`;
}

/**
 * Normaliza valor DMX (0-255) para 0-1
 */
export function normalizeDmxValue(value: number): number {
  return Math.max(0, Math.min(1, value / 255));
}

/**
 * Aplica intensidade a um valor RGB
 */
export function applyIntensity(rgb: RGBValue, intensity: number): RGBValue {
  const normalized = normalizeDmxValue(intensity);
  return {
    r: Math.round(rgb.r * normalized),
    g: Math.round(rgb.g * normalized),
    b: Math.round(rgb.b * normalized),
  };
}

/**
 * Obtém o label correto para um slider baseado nos canais selecionados
 */
export function getSliderLabel(
  sliderId: SliderId,
  selectedChannels: Set<number>
): string {
  switch (sliderId) {
    case 1:
      return 'Intensidade Geral';
    case 2:
      if (selectedChannels.has(7)) {
        return 'Estrobo Ribaltas';
      }
      return 'Slider 2';
    case 3:
      return 'Canal RGB';
    case 4:
      if (selectedChannels.has(3) || selectedChannels.has(4) || 
          selectedChannels.has(5) || selectedChannels.has(6)) {
        return 'Pan Movings';
      }
      return 'Slider 4';
    case 5:
      if (selectedChannels.has(3) || selectedChannels.has(4) || 
          selectedChannels.has(5) || selectedChannels.has(6)) {
        return 'Tilt Movings';
      }
      return 'Slider 5';
    case 6:
    case 7:
    case 8:
      return 'Canal RGB';
    default:
      return `Slider ${sliderId}`;
  }
}


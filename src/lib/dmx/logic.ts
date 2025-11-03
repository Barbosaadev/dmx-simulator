import type { ChannelId, RGBValue, SceneBankId } from '@/src/lib/dmx/types';

export interface SceneBank {
  id: SceneBankId;
  name: string;
  emoji: string;
  type: 'color' | 'special';
}

export interface SceneConfig {
  color?: RGBValue;
  intensity?: number;
  auto?: boolean;
  pan?: boolean;
  random?: boolean;
  tilt?: boolean;
  movingTiltSequence?: number[];
}

export const CHANNEL_MAPPINGS: Array<{ id: ChannelId; name: string; type: 'cob' | 'parleds' | 'moving' | 'ribaltas' | 'keylight'; position?: 'front' | 'back' }> = [
  { id: 1, name: 'Cob Frontal', type: 'cob' as const, position: 'front' as const },
  { id: 2, name: 'Todos Par LEDs', type: 'parleds' as const },
  { id: 3, name: 'Moving Frontal 1', type: 'moving' as const, position: 'front' as const },
  { id: 4, name: 'Moving Frontal 2', type: 'moving' as const, position: 'front' as const },
  { id: 5, name: 'Moving Traseiro 1', type: 'moving' as const, position: 'back' as const },
  { id: 6, name: 'Moving Traseiro 2', type: 'moving' as const, position: 'back' as const },
  { id: 7, name: 'Todas Ribaltas', type: 'ribaltas' as const },
  { id: 8, name: 'Keylight 1', type: 'keylight' as const },
  { id: 9, name: 'Keylight 2', type: 'keylight' as const },
  { id: 10, name: 'Keylight 3', type: 'keylight' as const },
  { id: 11, name: 'Keylight 4', type: 'keylight' as const },
  { id: 12, name: 'Keylight 5', type: 'keylight' as const },
];

export const SCENE_BANKS: Record<SceneBankId, SceneBank & { config: SceneConfig }> = {
  // Padrões
  1: {
    id: 1,
    name: 'Branco',
    emoji: '⚪',
    type: 'color',
    config: { color: { r: 255, g: 255, b: 255 } },
  },
  2: {
    id: 2,
    name: 'Vermelho',
    emoji: '🔴',
    type: 'color',
    config: { color: { r: 255, g: 0, b: 0 } },
  },
  3: {
    id: 3,
    name: 'Azul',
    emoji: '🔵',
    type: 'color',
    config: { color: { r: 0, g: 0, b: 255 } },
  },
  4: {
    id: 4,
    name: 'Laranja',
    emoji: '🟠',
    type: 'color',
    config: { color: { r: 255, g: 165, b: 0 } },
  },
  5: {
    id: 5,
    name: 'Lilas',
    emoji: '🟣',
    type: 'color',
    config: { color: { r: 147, g: 112, b: 219 } },
  },
  6: {
    id: 6,
    name: 'Verde',
    emoji: '🟢',
    type: 'color',
    config: { color: { r: 0, g: 255, b: 0 } },
  },
  7: {
    id: 7,
    name: 'Rosa',
    emoji: '💗',
    type: 'color',
    config: { color: { r: 255, g: 192, b: 203 } },
  },
  8: {
    id: 8,
    name: 'Amarelo',
    emoji: '🟡',
    type: 'color',
    config: { color: { r: 255, g: 255, b: 0 } },
  },
  9: {
    id: 9,
    name: 'Ciano',
    emoji: '🩵',
    type: 'color',
    config: { color: { r: 0, g: 255, b: 255 } },
  },
  // Especiais
  10: {
    id: 10,
    name: 'Vermelho + Auto',
    emoji: '🔴',
    type: 'special',
    config: { color: { r: 255, g: 0, b: 0 }, auto: true },
  },
  11: {
    id: 11,
    name: 'Azul + Pan',
    emoji: '🔵',
    type: 'special',
    config: { color: { r: 0, g: 0, b: 255 }, pan: true },
  },
  12: {
    id: 12,
    name: 'Random',
    emoji: '❔',
    type: 'special',
    config: { random: true },
  },
  13: {
    id: 13,
    name: 'Azul/Ciano + Auto',
    emoji: '🔵',
    type: 'special',
    config: { color: { r: 0, g: 200, b: 255 }, auto: true },
  },
  17: {
    id: 17,
    name: 'Laranja + Movings Tilt',
    emoji: '🟠',
    type: 'special',
    config: { 
      color: { r: 255, g: 165, b: 0 }, 
      tilt: true,
      movingTiltSequence: [1, 2, 3, 4],
    },
  },
  18: {
    id: 18,
    name: 'Ciano + Movings Tilt',
    emoji: '🩵',
    type: 'special',
    config: { 
      color: { r: 0, g: 255, b: 255 }, 
      tilt: true,
      movingTiltSequence: [1, 2, 3, 4],
    },
  },
  23: {
    id: 23,
    name: 'Só Cobs',
    emoji: '💡',
    type: 'special',
    config: { 
      intensity: 50,
      // Cores seguem sequência dos bancos padrão
    },
  },
};

/**
 * Obtém cor aleatória para modo random
 */
export function getRandomColor(): RGBValue {
  return {
    r: Math.floor(Math.random() * 255),
    g: Math.floor(Math.random() * 255),
    b: Math.floor(Math.random() * 255),
  };
}

/**
 * Obtém cor do banco 23 baseada na sequência de cenas
 */
export function getBank23Color(sceneIndex: number): RGBValue {
  const colors: RGBValue[] = [
    { r: 255, g: 255, b: 255 }, // Branco
    { r: 255, g: 0, b: 0 },     // Vermelho
    { r: 0, g: 0, b: 255 },     // Azul
    { r: 255, g: 165, b: 0 },   // Laranja
    { r: 147, g: 112, b: 219 }, // Lilas
    { r: 0, g: 255, b: 0 },     // Verde
    { r: 255, g: 192, b: 203 }, // Rosa
    { r: 255, g: 255, b: 0 },   // Amarelo
    { r: 0, g: 255, b: 255 },   // Ciano
  ];
  return colors[sceneIndex % colors.length];
}


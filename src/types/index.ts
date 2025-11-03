export type ChannelId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type SliderId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type SceneBankId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 17 | 18 | 23;

export interface ChannelMapping {
  id: ChannelId;
  name: string;
  type: 'cob' | 'parleds' | 'moving' | 'ribaltas' | 'keylight';
  position?: 'front' | 'back';
}

export interface SliderConfig {
  id: SliderId;
  label: string;
  conditional?: {
    channels: ChannelId[];
    label: string;
  };
  type: 'intensity' | 'strobe' | 'rgb' | 'pan';
}

export interface SceneBank {
  id: SceneBankId;
  name: string;
  emoji: string;
  type: 'color' | 'special';
  config: SceneConfig;
}

export interface SceneConfig {
  color?: string;
  intensity?: number;
  auto?: boolean;
  pan?: boolean;
  random?: boolean;
  tilt?: boolean;
  movingTiltSequence?: number[];
}

export interface RGBValue {
  r: number;
  g: number;
  b: number;
}

export interface DMXState {
  selectedChannels: Set<ChannelId>;
  sliderValues: Record<SliderId, number>;
  activeScene: SceneBankId | null;
  blackout: boolean;
  autoMode: boolean;
}


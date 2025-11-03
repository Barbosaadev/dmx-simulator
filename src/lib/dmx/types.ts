export type ChannelId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type SliderId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type SceneBankId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 17 | 18 | 23;

export interface ChannelMapping {
  id: ChannelId;
  name: string;
  type: 'cob' | 'parleds' | 'moving' | 'ribaltas' | 'keylight';
  position?: 'front' | 'back';
}

export interface RGBValue {
  r: number;
  g: number;
  b: number;
}


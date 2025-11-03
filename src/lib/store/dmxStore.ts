import { SCENE_BANKS, getBank23Color, getRandomColor } from '@/src/lib/dmx/logic';
import type { ChannelId, SceneBankId, SliderId } from '@/src/lib/dmx/types';
import { applyIntensity, rgbToHex } from '@/src/lib/dmx/utils';
import { create } from 'zustand';

export interface DMXState {
  selectedChannels: Set<ChannelId>;
  sliderValues: Record<SliderId, number>;
  activeScene: SceneBankId | null;
  blackout: boolean;
  autoMode: boolean;
  sceneCycleIndex: number; // Para bancos especiais que precisam de ciclo
}

interface DMXActions {
  toggleChannel: (channel: ChannelId) => void;
  setSliderValue: (sliderId: SliderId, value: number) => void;
  activateScene: (sceneId: SceneBankId) => void;
  clearScene: () => void;
  toggleBlackout: () => void;
  toggleAutoMode: () => void;
  incrementSceneCycle: () => void;
  reset: () => void;
}

interface DMXStore extends DMXState, DMXActions {
  getCurrentColor: () => string;
  getEffectiveIntensity: () => number;
}

const initialSliderValues: Record<SliderId, number> = {
  1: 255, // Intensidade geral inicia no máximo
  2: 0,
  3: 255, // RGB
  4: 128, // Pan/Tilt (centro)
  5: 128,
  6: 255, // RGB
  7: 255, // RGB
  8: 255, // RGB
};

export const useDmxStore = create<DMXStore>((set, get) => ({
  // Estado inicial
  selectedChannels: new Set(),
  sliderValues: initialSliderValues,
  activeScene: null,
  blackout: false,
  autoMode: false,
  sceneCycleIndex: 0,

  // Ações
  toggleChannel: (channel) =>
    set((state) => {
      const newSet = new Set(state.selectedChannels);
      if (newSet.has(channel)) {
        newSet.delete(channel);
      } else {
        newSet.add(channel);
      }
      return { selectedChannels: newSet };
    }),

  setSliderValue: (sliderId, value) =>
    set((state) => ({
      sliderValues: { ...state.sliderValues, [sliderId]: value },
    })),

  activateScene: (sceneId) =>
    set((state) => {
      const scene = SCENE_BANKS[sceneId];
      const newState: Partial<DMXState> = {
        activeScene: sceneId,
        sceneCycleIndex: 0,
      };

      // Se for banco 12 (random), gerar cor aleatória
      if (sceneId === 12) {
        // Random não muda slider RGB diretamente, mas podemos calcular a cor
        return { ...state, ...newState };
      }

      // Se for banco 23, configurar apenas cobs com intensidade baixa
      if (sceneId === 23) {
        return {
          ...state,
          ...newState,
          selectedChannels: new Set([1] as ChannelId[]), // Apenas canal 1 (cob)
        };
      }

      // Para outros bancos, aplicar cor se existir
      if (scene.config.color) {
        // Os sliders RGB (3, 6, 7, 8) podem ser usados para representar a cor
        // Simplificando: vamos usar slider 3 como RGB principal
        const rgb = scene.config.color;
        return {
          ...state,
          ...newState,
          sliderValues: {
            ...state.sliderValues,
            3: Math.max(rgb.r, rgb.g, rgb.b), // Usar maior valor RGB como referência
          },
        };
      }

      return { ...state, ...newState };
    }),

  clearScene: () =>
    set({
      activeScene: null,
      sceneCycleIndex: 0,
    }),

  toggleBlackout: () =>
    set((state) => ({
      blackout: !state.blackout,
    })),

  toggleAutoMode: () =>
    set((state) => ({
      autoMode: !state.autoMode,
    })),

  incrementSceneCycle: () =>
    set((state) => ({
      sceneCycleIndex: state.sceneCycleIndex + 1,
    })),

  reset: () =>
    set({
      selectedChannels: new Set(),
      sliderValues: initialSliderValues,
      activeScene: null,
      blackout: false,
      autoMode: false,
      sceneCycleIndex: 0,
    }),

  // Computed values
  getCurrentColor: () => {
    const state = get();
    
    if (state.blackout) {
      return '#000000';
    }

    // Se há cena ativa, usar cor da cena
    if (state.activeScene) {
      const scene = SCENE_BANKS[state.activeScene];
      
      if (state.activeScene === 12) {
        // Random: gerar nova cor
        const randomColor = getRandomColor();
        const withIntensity = applyIntensity(randomColor, state.sliderValues[1]);
        return rgbToHex(withIntensity);
      }

      if (state.activeScene === 23) {
        // Banco 23: cobs com cor sequencial e baixa intensidade
        const color = getBank23Color(state.sceneCycleIndex);
        const withIntensity = applyIntensity(color, state.sliderValues[1] * 0.2); // 20% da intensidade
        return rgbToHex(withIntensity);
      }

      if (scene.config.color) {
        const withIntensity = applyIntensity(
          scene.config.color,
          state.sliderValues[1]
        );
        return rgbToHex(withIntensity);
      }
    }

    // Se não há cena, calcular cor baseada nos sliders RGB
    // Simplificação: usar sliders 3, 6, 7, 8 como canais RGB
    const r = Math.max(
      state.sliderValues[3] || 0,
      state.sliderValues[6] || 0,
      state.sliderValues[7] || 0
    );
    const g = Math.max(
      state.sliderValues[6] || 0,
      state.sliderValues[7] || 0,
      state.sliderValues[8] || 0
    );
    const b = Math.max(
      state.sliderValues[7] || 0,
      state.sliderValues[8] || 0,
      state.sliderValues[3] || 0
    );

    const rgb = applyIntensity({ r, g, b }, state.sliderValues[1]);
    return rgbToHex(rgb);
  },

  getEffectiveIntensity: () => {
    const state = get();
    if (state.blackout) return 0;
    return state.sliderValues[1];
  },
}));


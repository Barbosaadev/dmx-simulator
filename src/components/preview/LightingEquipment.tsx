'use client';

import { CHANNEL_MAPPINGS } from '@/src/lib/dmx/logic';
import { useDmxStore } from '@/src/lib/store/dmxStore';
import { CobLight } from './equipment/CobLight';
import { Keylight } from './equipment/Keylight';
import { MovingLight } from './equipment/MovingLight';
import { ParLed } from './equipment/ParLed';
import { Ribalta } from './equipment/Ribalta';

export function LightingEquipment() {
  const selectedChannels = useDmxStore((state) => state.selectedChannels);
  const sliderValues = useDmxStore((state) => state.sliderValues);
  const activeScene = useDmxStore((state) => state.activeScene);
  const blackout = useDmxStore((state) => state.blackout);
  const getCurrentColor = useDmxStore((state) => state.getCurrentColor);

  const color = getCurrentColor();
  const baseIntensity = sliderValues[1] / 255; // Slider 1: Intensidade geral

  // Determinar se pan/tilt devem estar ativos (apenas quando movings estão selecionados)
  const movingChannels = [3, 4, 5, 6] as const;
  const hasMovingSelected = movingChannels.some(id => selectedChannels.has(id));
  const panValue = hasMovingSelected ? sliderValues[4] / 255 : 0.5; // 0.5 = centro
  const tiltValue = hasMovingSelected ? sliderValues[5] / 255 : 0.5; // 0.5 = centro

  return (
    <group>
      {CHANNEL_MAPPINGS.map((channel) => {
        // Equipamento está ativo se:
        // 1. O canal está selecionado OU
        // 2. Há uma cena ativa (cenas ativam todos os canais conforme sua configuração)
        const isActive = (selectedChannels.has(channel.id) || (activeScene !== null)) && !blackout;
        
        // Intensidade só aplica nos canais selecionados
        // O slider 1 controla a intensidade apenas dos canais selecionados
        let channelIntensity = 0;
        if (activeScene !== null && isActive) {
          // Com cena ativa, aplicar intensidade baseada no slider 1
          channelIntensity = baseIntensity;
        } else if (selectedChannels.has(channel.id)) {
          // Sem cena ativa, intensidade só aplica se o canal está selecionado
          channelIntensity = baseIntensity;
        }

        switch (channel.type) {
          case 'moving':
            // Pan e tilt só funcionam quando este moving específico está selecionado
            const movingHasPanTilt = selectedChannels.has(channel.id);
            return (
              <MovingLight
                key={channel.id}
                channelId={channel.id}
                position={channel.position === 'front' ? 'front' : 'back'}
                isActive={isActive}
                intensity={channelIntensity}
                color={color}
                pan={movingHasPanTilt ? panValue : 0.5}
                tilt={movingHasPanTilt ? tiltValue : -0.5}
              />
            );
          case 'parleds':
            // Canal 2 controla TODOS os 6 Par LEDs
            // Criar 6 instâncias individuais
            return (
              <>
                {[0, 1, 2, 3, 4, 5].map((parIndex) => (
                  <ParLed
                    key={`parled-${parIndex}`}
                    channelId={channel.id}
                    parIndex={parIndex}
                    isActive={isActive}
                    intensity={channelIntensity}
                    color={color}
                  />
                ))}
              </>
            );
          case 'cob':
            return (
              <CobLight
                key={channel.id}
                channelId={channel.id}
                position={channel.position === 'front' ? 'front' : 'back'}
                isActive={isActive}
                intensity={channelIntensity}
                color={color}
              />
            );
          case 'ribaltas':
            return (
              <Ribalta
                key={channel.id}
                channelId={channel.id}
                isActive={isActive}
                intensity={channelIntensity}
                color={color}
                strobe={sliderValues[2] / 255}
              />
            );
          case 'keylight':
            return (
              <Keylight
                key={channel.id}
                channelId={channel.id}
                isActive={isActive}
                intensity={channelIntensity}
                color={color}
              />
            );
          default:
            return null;
        }
      })}
    </group>
  );
}


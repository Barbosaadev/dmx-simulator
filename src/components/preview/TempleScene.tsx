'use client';

import { useDmxStore } from '@/src/lib/store/dmxStore';
import { LightingEquipment } from './LightingEquipment';
import { TempleStructure } from './TempleStructure';
import { CeilingLights } from './equipment/CeilingLights';

export function TempleScene() {
  const blackout = useDmxStore((state) => state.blackout);
  const selectedChannels = useDmxStore((state) => state.selectedChannels);
  
  // Simular as 5 chaves interruptores das luzes de teto
  // Por enquanto, todas ligadas por padrão (pode ser controlado depois)
  const ceilingLightsActive = !blackout; // Todas as fileiras ativas quando não está em blackout
  
  return (
    <group>
      {/* Estrutura do templo */}
      <TempleStructure />
      
      {/* Luzes de teto (5 fileiras x 3 painéis) */}
      {[1, 2, 3, 4, 5].map((rowId) => (
        <CeilingLights key={`ceiling-${rowId}`} rowId={rowId} isActive={ceilingLightsActive} />
      ))}
      
      {/* Equipamentos de iluminação */}
      {!blackout && <LightingEquipment />}
    </group>
  );
}


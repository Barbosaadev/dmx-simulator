'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { PointLight as PointLightType } from 'three';

interface RibaltaProps {
  channelId: number;
  isActive: boolean;
  intensity: number;
  color: string;
  strobe: number; // 0-1, controle de estrobo
}

export function Ribalta({ channelId, isActive, intensity, color, strobe }: RibaltaProps) {
  const lightRef = useRef<PointLightType>(null);
  
  // Ribaltas na frente do palco, baixas
  const RIBALTA_POSITIONS = [
    { x: -4, z: 4.5, y: 1 },
    { x: 4, z: 4.5, y: 1 },
  ];
  
  const pos = RIBALTA_POSITIONS[channelId % RIBALTA_POSITIONS.length];
  const lightIntensity = isActive ? intensity * 1.2 : 0;
  
  // Efeito de estrobo (pisca baseado no valor do slider)
  const strobeEffect = strobe > 0.1 ? (strobe - 0.1) * 10 : 0;
  
  useFrame(({ clock }) => {
    if (lightRef.current && isActive && strobeEffect > 0) {
      // Estrobo: pisca baseado no tempo e no valor do slider
      const strobeSpeed = strobeEffect * 10; // Velocidade do estrobo
      const strobeOn = Math.sin(clock.elapsedTime * strobeSpeed) > 0;
      lightRef.current.intensity = strobeOn ? lightIntensity : 0;
    } else if (lightRef.current && isActive) {
      lightRef.current.intensity = lightIntensity;
    }
  });

  return (
    <group position={[pos.x, pos.y, pos.z]}>
      {/* Carcaça da ribalta */}
      <mesh castShadow>
        <boxGeometry args={[0.5, 0.3, 0.3]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.6} roughness={0.4} />
      </mesh>
      
      {/* Luz */}
      {isActive && (
        <>
          <pointLight
            ref={lightRef}
            position={[0, 0.5, 0]}
            intensity={lightIntensity}
            color={color}
            distance={8}
            decay={2}
          />
          
          {/* Feixe de luz visível */}
          <mesh rotation={[0, 0, Math.PI / 4]} position={[0, 1, 0]}>
            <coneGeometry args={[0.3, 2, 16]} />
            <meshBasicMaterial 
              color={color} 
              transparent 
              opacity={intensity * 0.2}
              side={2}
            />
          </mesh>
        </>
      )}
    </group>
  );
}


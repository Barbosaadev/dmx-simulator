'use client';

import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { Mesh } from 'three';

interface MovingLightProps {
  channelId: number;
  position: 'front' | 'back';
  isActive: boolean;
  intensity: number;
  color: string;
  pan: number; // 0-1
  tilt: number; // 0-1
}

export function MovingLight({ 
  channelId, 
  position, 
  isActive, 
  intensity, 
  color,
  pan,
  tilt 
}: MovingLightProps) {
  const lightRef = useRef<Mesh>(null);
  
  // Posições base dos movings
  const MOVING_POSITIONS = {
    back: [
      { x: -5, z: 5, id: 5 },
      { x: 4, z: 5, id: 6 },
    ],
    front: [
      { x: -5, z: -6, id: 3 },
      { x: 5, z: -6, id: 4 },
    ],
  };
  
  const movingPos = MOVING_POSITIONS[position].find(pos => pos.id === channelId) || MOVING_POSITIONS[position][0];
  const lightIntensity = isActive ? intensity * 2 : 0;
  
  // Converter pan e tilt para rotação
  // Pan: 0 = totalmente à esquerda (-90°), 0.5 = centro (0°), 1 = totalmente à direita (+90°)
  // Tilt: 0 = totalmente para cima (0°), 0.5 = horizontal (-45°), 1 = totalmente para baixo (-90°)
  const panAngle = (pan - 0.5) * Math.PI; // -90° a +90° (Y rotation - horizontal)
  const tiltAngle = -(tilt * Math.PI / 2); // 0° a -90° (X rotation - vertical)

  useFrame(() => {
    if (lightRef.current) {
      // Aplicar rotação pan/tilt sempre (para mostrar posição mesmo quando inativo)
      // Pan: rotação Y (horizontal) - gira esquerda/direita
      // Tilt: rotação X (vertical) - inclina para frente/trás
      lightRef.current.rotation.y = panAngle;
      lightRef.current.rotation.x = tiltAngle;
      lightRef.current.rotation.z = 0; // Sem rotação no eixo Z
    }
  });

  return (
    <group position={[movingPos.x, 5.5, movingPos.z]}>
      {/* Base do moving */}
      <mesh ref={lightRef} castShadow>
        <cylinderGeometry args={[0.2, 0.1, 0.5]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Spot light - rotacionado com pan e tilt */}
      {isActive && (
        <group rotation={[tiltAngle, panAngle, 0]}>
          <spotLight
            position={[0, 0, 0]}
            angle={0.4}
            penumbra={0.3}
            intensity={lightIntensity}
            color={color}
            castShadow
          />
          
          {/* Feixe de luz visível */}
          <mesh rotation={[0, 0, 0]} position={[0, -3, 0]}>
            <coneGeometry args={[1, 8, 32, 1, true]} />
            <meshBasicMaterial 
              color={color} 
              transparent 
              opacity={intensity * 0.25}
              side={2} // DoubleSide
            />
          </mesh>
        </group>
      )}
    </group>
  );
}


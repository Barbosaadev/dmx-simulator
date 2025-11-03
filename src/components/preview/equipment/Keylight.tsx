'use client';

interface KeylightProps {
  channelId: number;
  isActive: boolean;
  intensity: number;
  color: string;
}

export function Keylight({ channelId, isActive, intensity, color }: KeylightProps) {
  // Keylights distribuídos pelo teto
  const KEYLIGHT_POSITIONS = [
    { x: -7, z: 2, y: 5.2 },
    { x: -4.5, z: 2, y: 5.2 },
    { x: -2, z: 2, y: 5.2 },
    { x: 2, z: 2, y: 5.2 },
    { x: 4.5, z: 2, y: 5.2 },
    { x: 7, z: 2, y: 5.2 },
  ];
  
  const pos = KEYLIGHT_POSITIONS[(channelId - 8) % KEYLIGHT_POSITIONS.length];
  const lightIntensity = isActive ? intensity * 1.8 : 0;

  return (
    <group position={[pos.x, pos.y, pos.z]}>
      {/* Carcaça do keylight */}
      <mesh castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.3]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Spot light */}
      {isActive && (
        <>
          <spotLight
            position={[0, -0.3, 0]}
            angle={0.3}
            penumbra={0.5}
            intensity={lightIntensity}
            color={color}
            castShadow
          />
          
          {/* Feixe de luz visível */}
          <mesh rotation={[Math.PI / 2.5, 0, 0]} position={[0, -1.5, 0.5]}>
            <coneGeometry args={[0.8, 3, 32]} />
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


'use client';

interface CobLightProps {
  channelId: number;
  position: 'front' | 'back';
  isActive: boolean;
  intensity: number;
  color: string;
}

export function CobLight({ channelId, position, isActive, intensity, color }: CobLightProps) {
  // COB frontal centralizado
  const COB_POSITION = { x: 0, z: 5, y: 5.5 };
  const lightIntensity = isActive ? intensity * 2 : 0;

  return (
    <group position={[COB_POSITION.x, COB_POSITION.y, COB_POSITION.z]}>
      {/* Carcaça do COB */}
      <mesh castShadow>
        <boxGeometry args={[0.4, 0.2, 0.4]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Spot light frontal */}
      {isActive && (
        <>
          <spotLight
            position={[0, -0.3, 0]}
            angle={0.6}
            penumbra={0.4}
            intensity={lightIntensity}
            color={color}
            castShadow
          />
          
          {/* Feixe de luz visível */}
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
            <coneGeometry args={[2, 6, 32]} />
            <meshBasicMaterial 
              color={color} 
              transparent 
              opacity={intensity * 0.25}
              side={2}
            />
          </mesh>
        </>
      )}
    </group>
  );
}


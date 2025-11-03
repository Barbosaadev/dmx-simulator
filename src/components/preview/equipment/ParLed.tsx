'use client';

interface ParLedProps {
  channelId: number;
  parIndex: number; // 0-5 para identificar qual dos 6 Par LEDs
  isActive: boolean;
  intensity: number;
  color: string;
}

export function ParLed({ parIndex, isActive, intensity, color }: ParLedProps) {
  // Posições dos 6 Par LEDs individuais (distribuídos pelo teto)
  const PAR_POSITIONS = [
    { x: -6, z: 3, y: 5 },   // Par LED 1
    { x: -3, z: 3, y: 5 },   // Par LED 2
    { x: 0, z: 3, y: 5 },    // Par LED 3
    { x: 3, z: 3, y: 5 },   // Par LED 4
    { x: 6, z: 3, y: 5 },   // Par LED 5
    { x: 0, z: -4, y: 5 },   // Par LED 6 (traseiro)
  ];
  
  const pos = PAR_POSITIONS[Math.min(5, Math.max(0, parIndex))];
  const lightIntensity = isActive ? intensity * 1.5 : 0;

  return (
    <group position={[pos.x, pos.y, pos.z]}>
      {/* Carcaça do Par LED */}
      <mesh castShadow>
        <sphereGeometry args={[0.2, 32, 32, 0, Math.PI * 2, 0, 1.5]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.7} roughness={0.3} />
      </mesh>
      
      {/* Luz */}
      {isActive && (
        <>
          <pointLight
            position={[0, -0.5, 0]}
            intensity={lightIntensity}
            color={color}
            distance={10}
            decay={2}
          />
          
          {/* Feixe de luz visível */}
          <mesh position={[0, -3, 0]}>
            <cylinderGeometry args={[0.2, 1.2, 6, 32]} />
            <meshBasicMaterial
              color={color} 
              transparent
              opacity={intensity * 0.15}
              side={2}
            />
          </mesh>
        </>
      )}
    </group>
  );
}


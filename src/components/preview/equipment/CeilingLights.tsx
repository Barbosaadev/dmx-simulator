'use client';

interface CeilingLightsProps {
  rowId: number; // 1-5
  isActive: boolean;
}

export function CeilingLights({ rowId, isActive }: CeilingLightsProps) {
  // 5 fileiras de luzes do teto
  const ROW_POSITIONS = [
    { z: 4.5, name: 'Fileira 1' },   // Mais próxima do palco
    { z: 2, name: 'Fileira 2' },
    { z: -0.5, name: 'Fileira 3' }, // Centro
    { z: -3, name: 'Fileira 4' },
    { z: -5.5, name: 'Fileira 5' },  // Mais longe do palco
  ];
  
  const rowPos = ROW_POSITIONS[rowId - 1] || ROW_POSITIONS[0];
  const PANEL_SPACING = 2.5; // Espaçamento entre painéis
  const PANEL_SIZE = 0.8;
  
  // 3 painéis por fileira
  const panelPositions = [
    { x: -PANEL_SPACING },
    { x: 0 },
    { x: PANEL_SPACING },
  ];

  return (
    <group>
      {panelPositions.map((panelPos, index) => (
        <group key={index} position={[panelPos.x, 5.8, rowPos.z]}>
          {/* Painel LED embutido */}
          <mesh receiveShadow>
            <boxGeometry args={[PANEL_SIZE, 0.1, PANEL_SIZE]} />
            <meshStandardMaterial 
              color={isActive ? "#ffffff" : "#1a1a1a"} 
              emissive={isActive ? "#ffffff" : "#000000"}
              emissiveIntensity={isActive ? 0.8 : 0}
            />
          </mesh>
          
          {/* Luz emitida */}
          {isActive && (
            <pointLight
              position={[0, -0.3, 0]}
              intensity={1.5}
              color="#ffffff"
              distance={8}
              decay={2}
            />
          )}
        </group>
      ))}
    </group>
  );
}


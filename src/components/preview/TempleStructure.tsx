'use client';

import { useRef } from 'react';
import { Mesh } from 'three';

export function TempleStructure() {
  const floorRef = useRef<Mesh>(null);
  const wallLeftRef = useRef<Mesh>(null);
  const wallRightRef = useRef<Mesh>(null);
  const wallBackRef = useRef<Mesh>(null);
  const ceilingRef = useRef<Mesh>(null);
  
  // Dimensões genéricas do templo (podem ser ajustadas depois)
  const TEMPLE_WIDTH = 25;
  const TEMPLE_DEPTH = 70;
  const TEMPLE_HEIGHT = 6;
  const WALL_THICKNESS = 0.2;

  return (
    <group>
      {/* Piso */}
      <mesh ref={floorRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -30]} receiveShadow>
        <planeGeometry args={[TEMPLE_WIDTH, TEMPLE_DEPTH]} />
        <meshStandardMaterial color="#868a88" roughness={0.8} />
      </mesh>

      {/* Teto */}
      <mesh 
        ref={ceilingRef} 
        rotation={[Math.PI / 2, 0, 0]} 
        position={[0, TEMPLE_HEIGHT, 0]}
        receiveShadow
      >
        <planeGeometry args={[TEMPLE_WIDTH, TEMPLE_DEPTH]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
      </mesh>

      {/* Parede esquerda */}
      <mesh 
        ref={wallLeftRef} 
        rotation={[0, Math.PI / 2, 0]} 
        position={[-TEMPLE_WIDTH / 2, TEMPLE_HEIGHT / 2, 0]}
        receiveShadow
      >
        <planeGeometry args={[TEMPLE_DEPTH, TEMPLE_HEIGHT]} />
        <meshStandardMaterial color="#3a3a3a" roughness={0.7} />
      </mesh>

      {/* Parede direita */}
      <mesh 
        ref={wallRightRef} 
        rotation={[0, -Math.PI / 2, 0]} 
        position={[TEMPLE_WIDTH / 2, TEMPLE_HEIGHT / 2, 0]}
        receiveShadow
      >
        <planeGeometry args={[TEMPLE_DEPTH, TEMPLE_HEIGHT]} />
        <meshStandardMaterial color="#3a3a3a" roughness={0.7} />
      </mesh>

      {/* Parede traseira */}
      <mesh 
        ref={wallBackRef} 
        position={[0, TEMPLE_HEIGHT / 2, -TEMPLE_DEPTH / 0]}
        receiveShadow
      >
        <planeGeometry args={[TEMPLE_WIDTH, TEMPLE_HEIGHT]} />
        <meshStandardMaterial color="#3a3a3a" roughness={0.7} />
      </mesh>

      {/* Bancos (representação simplificada) */}
      <Banks />
    </group>
  );
}

function Banks() {
  const BANK_ROWS = 8;
  const BANK_COLS = 9;
  const BANK_SPACING_X = (BANK_COLS / 3) * 1;
  const BANK_SPACING_Z = 5;
  const BANK_START_X = -(BANK_COLS * BANK_SPACING_X) / 2 + BANK_SPACING_X / 2;
  const BANK_START_Z = -45;

  return (
    <group>
      {Array.from({ length: BANK_ROWS }).map((_, rowIndex) =>
        Array.from({ length: BANK_COLS }).map((_, colIndex) => (
          <mesh
            key={`bank-${rowIndex}-${colIndex}`}
            position={[
              BANK_START_X + colIndex * BANK_SPACING_X,
              0.3,
              BANK_START_Z + rowIndex * BANK_SPACING_Z
            ]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[0.3, 0.5, 0.6]} />
            <meshStandardMaterial color="#4a4a4a" roughness={0.6} />
          </mesh>
        ))
      )}
    </group>
  );
}


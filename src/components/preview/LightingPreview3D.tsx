'use client';

import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { TempleScene } from './TempleScene';

export default function LightingPreview3D() {
  return (
    <div className="w-full h-full min-h-[600px] rounded-lg overflow-hidden shadow-2xl relative bg-black">
      <Canvas
        shadows
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]}
      >
        <PerspectiveCamera makeDefault position={[0, 8, 12]} fov={50} />
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={8}
          maxDistance={30}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.2}
        />
        
        {/* Iluminação ambiente - aumentada para não ficar muito escuro */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={0.5} castShadow />
        
        {/* Luz adicional para iluminar melhor o ambiente */}
        <pointLight position={[0, 8, 0]} intensity={0.3} color="#ffffff" />
        
        {/* Cena do templo */}
        <TempleScene />
      </Canvas>
      
      {/* Overlay de informações */}
      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm rounded-lg p-3 text-white text-xs">
        <div>Visualização 3D</div>
        <div className="text-[10px] text-gray-400 mt-1">
          Use o mouse para rotacionar
        </div>
      </div>
    </div>
  );
}


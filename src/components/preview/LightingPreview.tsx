'use client';

import { useDmxStore } from '@/src/lib/store/dmxStore';
import { useState } from 'react';
import LightingPreview3D from './LightingPreview3D';

export default function LightingPreview() {
  const [is3D, setIs3D] = useState(true);
  const currentColor = useDmxStore((state) => state.getCurrentColor());
  const effectiveIntensity = useDmxStore((state) => state.getEffectiveIntensity());
  const blackout = useDmxStore((state) => state.blackout);
  const activeScene = useDmxStore((state) => state.activeScene);

  const intensityPercentage = Math.round((effectiveIntensity / 255) * 100);

  if (is3D) {
    return (
      <div className="w-full h-full min-h-[600px] rounded-lg overflow-hidden shadow-2xl relative">
        <LightingPreview3D />
        
        {/* Toggle entre 2D e 3D */}
        <button
          onClick={() => setIs3D(false)}
          className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm hover:bg-black/80 rounded-lg px-3 py-2 text-white text-xs transition-all"
        >
          2D View
        </button>
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-[400px] rounded-lg overflow-hidden shadow-2xl relative">
      {/* Preview principal 2D */}
      <div
        className="w-full h-full transition-all duration-300 ease-in-out"
        style={{
          backgroundColor: currentColor,
          opacity: blackout ? 0 : 1,
        }}
      >
        {/* Overlay com informações */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20">
          <div className="bg-black/60 backdrop-blur-sm rounded-lg p-4 text-white text-center">
            <div className="text-sm mb-2">Visualização de Iluminação</div>
            <div className="text-xs space-y-1">
              <div>Cor: <span className="font-mono">{currentColor}</span></div>
              <div>Intensidade: {intensityPercentage}%</div>
              {activeScene && (
                <div className="mt-2 pt-2 border-t border-white/30">
                  Cena Ativa: Banco {String(activeScene).padStart(2, '0')}
                </div>
              )}
              {blackout && (
                <div className="text-red-300 font-semibold">BLACKOUT</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Toggle entre 2D e 3D */}
      <button
        onClick={() => setIs3D(true)}
        className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm hover:bg-black/80 rounded-lg px-3 py-2 text-white text-xs transition-all"
      >
        3D View
      </button>

      {/* Indicador de intensidade */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="bg-black/60 backdrop-blur-sm rounded px-3 py-2">
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-300"
                style={{ width: `${intensityPercentage}%` }}
              />
            </div>
            <span className="text-white text-xs font-mono w-12 text-right">
              {intensityPercentage}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

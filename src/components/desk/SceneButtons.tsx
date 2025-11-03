'use client';

import { SCENE_BANKS } from '@/src/lib/dmx/logic';
import type { SceneBankId } from '@/src/lib/dmx/types';
import { useDmxStore } from '@/src/lib/store/dmxStore';

const SCENE_ORDER: SceneBankId[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 17, 18, 23];

export default function SceneButtons() {
  const activeScene = useDmxStore((state) => state.activeScene);
  const activateScene = useDmxStore((state) => state.activateScene);
  const clearScene = useDmxStore((state) => state.clearScene);

  const handleSceneClick = (sceneId: SceneBankId) => {
    if (activeScene === sceneId) {
      clearScene();
    } else {
      activateScene(sceneId);
    }
  };

  return (
    <div className="p-4 bg-gray-900 rounded-lg">
      <h3 className="text-white text-sm font-semibold mb-4">Bancos de Cenas</h3>
      <div className="grid grid-cols-4 gap-2">
        {SCENE_ORDER.map((sceneId) => {
          const scene = SCENE_BANKS[sceneId];
          const isActive = activeScene === sceneId;
          
          return (
            <button
              key={sceneId}
              onClick={() => handleSceneClick(sceneId)}
              className={`
                px-3 py-3 rounded-lg transition-all flex flex-col items-center justify-center
                ${isActive
                  ? 'bg-blue-600 text-white shadow-lg scale-105 ring-2 ring-blue-400'
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }
              `}
              title={scene.name}
            >
              <span className="text-2xl mb-1">{scene.emoji}</span>
              <span className="text-xs font-medium">
                {String(sceneId).padStart(2, '0')}
              </span>
            </button>
          );
        })}
      </div>
      {activeScene && (
        <div className="mt-4 p-2 bg-blue-900/30 rounded text-white text-xs text-center">
          Ativo: Banco {String(activeScene).padStart(2, '0')} - {SCENE_BANKS[activeScene].name}
        </div>
      )}
    </div>
  );
}


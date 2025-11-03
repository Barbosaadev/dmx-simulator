'use client';

import ChannelButtons from './ChannelButtons';
import ControlButtons from './ControlButtons';
import SceneButtons from './SceneButtons';
import Sliders from './Sliders';

export default function DeskContainer() {
  return (
    <div className="w-full max-w-6xl mx-auto p-4 bg-gray-800 rounded-xl shadow-2xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-2">
          MINIMESA DMX LPG Mini-192
        </h1>
        <p className="text-gray-400 text-sm">
          Simulador de Mesa de Iluminação
        </p>
      </div>

      <div className="space-y-4">
        <ControlButtons />
        <ChannelButtons />
        <Sliders />
        <SceneButtons />
      </div>
    </div>
  );
}


'use client';

import { useDmxStore } from '@/src/lib/store/dmxStore';

export default function ControlButtons() {
  const blackout = useDmxStore((state) => state.blackout);
  const autoMode = useDmxStore((state) => state.autoMode);
  const toggleBlackout = useDmxStore((state) => state.toggleBlackout);
  const toggleAutoMode = useDmxStore((state) => state.toggleAutoMode);
  const reset = useDmxStore((state) => state.reset);

  return (
    <div className="flex gap-3 p-4 bg-gray-900 rounded-lg">
      <button
        onClick={toggleBlackout}
        className={`
          flex-1 px-4 py-3 rounded-lg font-semibold transition-all
          ${blackout
            ? 'bg-red-600 text-white shadow-lg ring-2 ring-red-400'
            : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }
        `}
      >
        {blackout ? '🔴 BLACKOUT' : 'Blackout'}
      </button>
      <button
        onClick={toggleAutoMode}
        className={`
          flex-1 px-4 py-3 rounded-lg font-semibold transition-all
          ${autoMode
            ? 'bg-green-600 text-white shadow-lg ring-2 ring-green-400'
            : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }
        `}
      >
        {autoMode ? '🟢 AUTO' : 'Automático'}
      </button>
      <button
        onClick={reset}
        className="px-4 py-3 rounded-lg bg-gray-700 text-gray-300 hover:bg-gray-600 font-semibold transition-all"
      >
        Reset
      </button>
    </div>
  );
}


'use client';

import { CHANNEL_MAPPINGS } from '@/src/lib/dmx/logic';
import { useDmxStore } from '@/src/lib/store/dmxStore';

export default function ChannelButtons() {
  const selectedChannels = useDmxStore((state) => state.selectedChannels);
  const toggleChannel = useDmxStore((state) => state.toggleChannel);

  return (
    <div className="grid grid-cols-4 gap-2 p-4 bg-gray-900 rounded-lg">
      <h3 className="col-span-4 text-white text-sm font-semibold mb-2">
        Canais Fixos (1-12)
      </h3>
      {CHANNEL_MAPPINGS.map((channel) => {
        const isSelected = selectedChannels.has(channel.id);
        return (
          <button
            key={channel.id}
            onClick={() => toggleChannel(channel.id)}
            className={`
              px-3 py-2 rounded text-xs font-medium transition-all
              ${isSelected
                ? 'bg-blue-600 text-white shadow-lg scale-105'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }
            `}
          >
            <div className="font-bold">{channel.id}</div>
            <div className="text-[10px] mt-0.5">{channel.name}</div>
          </button>
        );
      })}
    </div>
  );
}


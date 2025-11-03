'use client';

import type { SliderId } from '@/src/lib/dmx/types';
import { getSliderLabel } from '@/src/lib/dmx/utils';
import { useDmxStore } from '@/src/lib/store/dmxStore';

export default function Sliders() {
  const selectedChannels = useDmxStore((state) => state.selectedChannels);
  const sliderValues = useDmxStore((state) => state.sliderValues);
  const setSliderValue = useDmxStore((state) => state.setSliderValue);

  const sliders: Array<{ id: SliderId; defaultLabel: string }> = [
    { id: 1, defaultLabel: 'Intensidade Geral' },
    { id: 2, defaultLabel: 'Slider 2' },
    { id: 3, defaultLabel: 'Canal RGB' },
    { id: 4, defaultLabel: 'Slider 4' },
    { id: 5, defaultLabel: 'Slider 5' },
    { id: 6, defaultLabel: 'Canal RGB' },
    { id: 7, defaultLabel: 'Canal RGB' },
    { id: 8, defaultLabel: 'Canal RGB' },
  ];

  return (
    <div className="space-y-4 p-4 bg-gray-900 rounded-lg">
      <h3 className="text-white text-sm font-semibold mb-4">Sliders</h3>
      <div className="grid grid-cols-2 gap-4">
        {sliders.map((slider) => {
          const value = sliderValues[slider.id];
          const label = getSliderLabel(slider.id, selectedChannels);
          const percentage = Math.round((value / 255) * 100);

          return (
            <div key={slider.id} className="flex flex-col">
              <div className="flex justify-between items-center mb-2">
                <span className="text-white text-xs font-medium">
                  {label}
                </span>
                <span className="text-gray-400 text-xs">{percentage}%</span>
              </div>
              <div className="relative">
                <input
                  type="range"
                  min="0"
                  max="255"
                  value={value}
                  onChange={(e) => setSliderValue(slider.id, parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                  style={{
                    background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${percentage}%, #374151 ${percentage}%, #374151 100%)`,
                  }}
                />
                <div className="flex justify-between mt-1">
                  <span className="text-gray-500 text-[10px]">0</span>
                  <span className="text-gray-500 text-[10px]">255</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 18px;
          height: 18px;
          background: #3b82f6;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }
        .slider::-moz-range-thumb {
          width: 18px;
          height: 18px;
          background: #3b82f6;
          border-radius: 50%;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }
      `}</style>
    </div>
  );
}


import React from 'react';
import { useQRStore } from '../../store/qrStore';
import { cn } from '../../utils/cn';

const presetColors = [
  { hex: '#ffffff', name: 'Pure White' },
  { hex: '#f8fafc', name: 'Slate Ice' },
  { hex: '#f1f5f9', name: 'Ghost Gray' },
  { hex: '#faf5ff', name: 'Lavender Mist' },
  { hex: '#e0f2fe', name: 'Ocean Air' },
  { hex: '#fdf2f8', name: 'Soft Rose' },
];

export default function BackgroundsTab() {
  const { qrOptions, updateQROptions } = useQRStore();

  const activeColor = qrOptions.backgroundOptions.color || '#ffffff';

  return (
    <div className="space-y-6">
      {/* Background Controller Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
        
        {/* Color pickers */}
        <div className="space-y-4">
          <label className="text-xs font-extrabold text-slate-700 block uppercase tracking-wider">Background Color</label>
          <div className="flex gap-2.5">
            <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-slate-200 shadow-sm shrink-0">
              <input 
                type="color" 
                value={activeColor === 'transparent' ? '#ffffff' : activeColor}
                onChange={(e) => updateQROptions('backgroundOptions', 'color', e.target.value)}
                className="absolute inset-[-4px] w-[56px] h-[56px] cursor-pointer border-none p-0 bg-transparent"
              />
            </div>
            <input 
              type="text" 
              value={activeColor} 
              onChange={(e) => updateQROptions('backgroundOptions', 'color', e.target.value)} 
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 focus:border-purple-500 focus:outline-none text-sm font-semibold uppercase text-slate-700"
            />
          </div>

          <label className="flex items-center gap-3 cursor-pointer select-none">
            <input 
              type="checkbox" 
              checked={activeColor === 'transparent'}
              onChange={(e) => updateQROptions('backgroundOptions', 'color', e.target.checked ? 'transparent' : '#ffffff')}
              className="w-4.5 h-4.5 rounded border-slate-300 text-purple-600 focus:ring-purple-500 cursor-pointer"
            />
            <div className="flex flex-col">
              <span className="text-sm font-bold text-slate-800">Transparent Background</span>
              <span className="text-xs text-slate-500 font-semibold">Allow the background to be transparent when exported.</span>
            </div>
          </label>
        </div>

        {/* Popular Presets */}
        <div className="space-y-3">
          <label className="text-xs font-extrabold text-slate-700 block uppercase tracking-wider">Preset Color Options</label>
          <div className="grid grid-cols-2 gap-2">
            {presetColors.map((color) => (
              <button
                key={color.hex}
                onClick={() => updateQROptions('backgroundOptions', 'color', color.hex)}
                className={cn(
                  "flex items-center gap-2.5 p-2 px-3 rounded-xl border transition-all text-left cursor-pointer hover:scale-102",
                  activeColor === color.hex
                    ? "bg-purple-50 border-purple-200"
                    : "bg-slate-50 border-slate-100 hover:bg-slate-100/50"
                )}
              >
                <div 
                  className="w-5 h-5 rounded-md border border-slate-200/50 shadow-sm shrink-0" 
                  style={{ backgroundColor: color.hex }}
                />
                <span className="text-xs font-semibold text-slate-700">{color.name}</span>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

import React from 'react';
import { useQRStore } from '../../store/qrStore';
import { Ban, Check } from 'lucide-react';
import { cn } from '../../utils/cn';

const frames = [
  { id: 'none', label: 'No Frame' },
  { id: 'frame1', label: 'Bottom Label' },
  { id: 'frame2', label: 'Top Label' },
  { id: 'frame3', label: 'Pill Bottom' },
  { id: 'frame4', label: 'Basic Card' },
];

export default function FrameTab() {
  const { frameOptions, setFrameStyle, updateFrameOptions } = useQRStore();

  return (
    <div className="space-y-6">
      {/* Scrollable Frame Selector */}
      <div className="flex gap-4 overflow-x-auto custom-scrollbar pb-2">
        {/* No Frame */}
        <button 
          type="button"
          onClick={() => setFrameStyle('none')}
          className={cn(
            "w-[100px] h-[100px] bg-[#1a1a1c] rounded-2xl flex flex-col items-center justify-center shrink-0 border-2 transition-all cursor-pointer relative group",
            frameOptions.style === 'none' 
              ? "border-purple-600 ring-2 ring-purple-600/30 scale-105 bg-[#252528]" 
              : "border-transparent hover:border-slate-500"
          )}
        >
          <Ban size={36} className="text-slate-400 group-hover:text-white transition-colors" strokeWidth={1.5} />
          <span className="text-[11px] font-bold text-slate-400 mt-2">No Frame</span>
          {frameOptions.style === 'none' && (
            <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center shadow-sm border border-white">
              <Check size={12} className="text-white" strokeWidth={3} />
            </div>
          )}
        </button>

        {/* Frame 1: Bottom Label */}
        <button 
          type="button"
          onClick={() => setFrameStyle('frame1')}
          className={cn(
            "w-[100px] h-[100px] bg-[#1a1a1c] rounded-2xl flex flex-col items-center justify-center shrink-0 border-2 transition-all cursor-pointer relative p-2",
            frameOptions.style === 'frame1' 
              ? "border-purple-600 ring-2 ring-purple-600/30 scale-105 bg-[#252528]" 
              : "border-transparent hover:border-slate-500"
          )}
        >
          <div className="w-[50px] h-[50px] border-2 border-white/60 rounded mb-2"></div>
          <div className="w-[70px] bg-white rounded-full py-0.5 text-center shadow-sm">
            <span className="text-[8px] font-extrabold text-black uppercase">SCAN ME</span>
          </div>
          {frameOptions.style === 'frame1' && (
            <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center shadow-sm border border-white">
              <Check size={12} className="text-white" strokeWidth={3} />
            </div>
          )}
        </button>

        {/* Frame 2: Top Label */}
        <button 
          type="button"
          onClick={() => setFrameStyle('frame2')}
          className={cn(
            "w-[100px] h-[100px] bg-[#1a1a1c] rounded-2xl flex flex-col items-center justify-center shrink-0 border-2 transition-all cursor-pointer relative p-2",
            frameOptions.style === 'frame2' 
              ? "border-purple-600 ring-2 ring-purple-600/30 scale-105 bg-[#252528]" 
              : "border-transparent hover:border-slate-500"
          )}
        >
          <div className="w-[70px] bg-white rounded-full py-0.5 text-center mb-1.5 shadow-sm">
            <span className="text-[8px] font-extrabold text-black uppercase">SCAN ME</span>
          </div>
          <div className="w-[50px] h-[50px] border-2 border-white/60 rounded"></div>
          {frameOptions.style === 'frame2' && (
            <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center shadow-sm border border-white">
              <Check size={12} className="text-white" strokeWidth={3} />
            </div>
          )}
        </button>

        {/* Frame 3: Pill Bottom */}
        <button 
          type="button"
          onClick={() => setFrameStyle('frame3')}
          className={cn(
            "w-[100px] h-[100px] bg-[#1a1a1c] rounded-2xl flex flex-col items-center justify-center shrink-0 border-2 transition-all cursor-pointer relative p-2",
            frameOptions.style === 'frame3' 
              ? "border-purple-600 ring-2 ring-purple-600/30 scale-105 bg-[#252528]" 
              : "border-transparent hover:border-slate-500"
          )}
        >
          <div className="w-[56px] h-[56px] border-2 border-white/60 rounded-[12px] mb-1 relative overflow-hidden flex items-end">
            <div className="w-full bg-white h-3.5 flex items-center justify-center">
              <span className="text-[7px] font-extrabold text-black uppercase">SCAN ME</span>
            </div>
          </div>
          {frameOptions.style === 'frame3' && (
            <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center shadow-sm border border-white">
              <Check size={12} className="text-white" strokeWidth={3} />
            </div>
          )}
        </button>

        {/* Frame 4: Basic Card */}
        <button 
          type="button"
          onClick={() => setFrameStyle('frame4')}
          className={cn(
            "w-[100px] h-[100px] bg-[#1a1a1c] rounded-2xl flex flex-col items-center justify-center shrink-0 border-2 transition-all cursor-pointer relative p-2",
            frameOptions.style === 'frame4' 
              ? "border-purple-600 ring-2 ring-purple-600/30 scale-105 bg-[#252528]" 
              : "border-transparent hover:border-slate-500"
          )}
        >
          <div className="w-[50px] h-[50px] border-2 border-white/60 rounded mb-1"></div>
          <span className="text-[9px] font-bold text-white/90 uppercase">SCAN ME</span>
          {frameOptions.style === 'frame4' && (
            <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center shadow-sm border border-white">
              <Check size={12} className="text-white" strokeWidth={3} />
            </div>
          )}
        </button>
      </div>

      {/* Frame Details Panel */}
      {frameOptions.style !== 'none' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm animate-in fade-in slide-in-from-bottom-3 duration-300">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700">Frame Label</label>
            <input 
              type="text" 
              value={frameOptions.text} 
              onChange={(e) => updateFrameOptions('text', e.target.value)} 
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-purple-500 focus:ring-1 focus:ring-purple-100 focus:outline-none text-sm font-semibold text-slate-800"
              placeholder="e.g. SCAN ME"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700">Frame Color</label>
            <div className="flex gap-2">
              <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-slate-200 shadow-sm shrink-0">
                <input 
                  type="color" 
                  value={frameOptions.color} 
                  onChange={(e) => updateFrameOptions('color', e.target.value)} 
                  className="absolute inset-[-4px] w-[48px] h-[48px] cursor-pointer border-none p-0 bg-transparent"
                />
              </div>
              <input 
                type="text" 
                value={frameOptions.color} 
                onChange={(e) => updateFrameOptions('color', e.target.value)} 
                className="flex-1 px-4 py-2 rounded-xl border border-slate-200 focus:border-purple-500 focus:outline-none text-sm font-semibold uppercase text-slate-700"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

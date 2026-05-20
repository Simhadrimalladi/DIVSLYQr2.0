import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function BodyShapeTab() {
  return (
    <div className="bg-[#f4ebe1] p-4 flex flex-col md:flex-row justify-between items-center bg-white/40 rounded-2xl border border-white/50">
      <div className="space-y-4">
        <h3 className="text-[#e85c41] font-bold text-lg">QR Codes with Body Shapes</h3>
        <ul className="space-y-2">
          {[
            'Choose from different body styles',
            'Customize shapes to match your brand',
            'Keep scans reliable with styled designs',
            'Create unique and modern QR codes'
          ].map((item, i) => (
            <li key={i} className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-black fill-black/10" />
              <span className="text-sm font-semibold text-slate-800">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col items-center gap-3 mt-6 md:mt-0 px-8">
        <div className="w-[80px] h-[80px] bg-white rounded-xl shadow-sm border border-slate-200 relative overflow-hidden flex items-center justify-center p-1">
          {/* Mockup of Body Shape QR */}
          <div className="w-full h-full relative">
            <div className="w-full h-full grid grid-cols-3 gap-[3px] opacity-70">
              <div className="bg-blue-400 rounded-full"></div>
              <div className="bg-pink-400 rounded-full"></div>
              <div className="bg-orange-400 rounded-full"></div>
              <div className="bg-purple-400 rounded-full"></div>
              <div className="bg-yellow-400 rounded-full"></div>
              <div className="bg-green-400 rounded-full"></div>
              <div className="bg-red-400 rounded-full"></div>
              <div className="bg-cyan-400 rounded-full"></div>
              <div className="bg-indigo-400 rounded-full"></div>
            </div>
          </div>
        </div>
        <button className="bg-[#4a3424] hover:bg-[#3d2b1e] text-white px-6 py-2 rounded-full text-sm font-semibold shadow-sm transition-colors">
          Signup Free
        </button>
      </div>
    </div>
  );
}

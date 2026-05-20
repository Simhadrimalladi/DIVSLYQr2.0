import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function MarkerShapeTab() {
  return (
    <div className="bg-[#f4ebe1] p-4 flex flex-col md:flex-row justify-between items-center bg-white/40 rounded-2xl border border-white/50">
      <div className="space-y-4">
        <h3 className="text-[#e85c41] font-bold text-lg">QR Codes with Marker Shapes</h3>
        <ul className="space-y-2">
          {[
            'Customize QR corners (markers)',
            'Choose square, rounded, or circle',
            'Change marker border width',
            'Match marker color to your brand'
          ].map((item, i) => (
            <li key={i} className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-black fill-black/10" />
              <span className="text-sm font-semibold text-slate-800">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col items-center gap-3 mt-6 md:mt-0 px-8">
        <div className="w-[80px] h-[80px] bg-white rounded-xl shadow-sm border border-slate-200 relative overflow-hidden flex items-center justify-center p-2">
          {/* Mockup of Marker Shape QR */}
          <div className="w-full h-full relative">
            <div className="absolute top-0 left-0 w-5 h-5 border-[3px] border-purple-600 rounded-lg flex items-center justify-center">
              <div className="w-2 h-2 bg-purple-600 rounded-sm"></div>
            </div>
            <div className="absolute top-0 right-0 w-5 h-5 border-[3px] border-purple-600 rounded-lg flex items-center justify-center">
              <div className="w-2 h-2 bg-purple-600 rounded-sm"></div>
            </div>
            <div className="absolute bottom-0 left-0 w-5 h-5 border-[3px] border-purple-600 rounded-lg flex items-center justify-center">
              <div className="w-2 h-2 bg-purple-600 rounded-sm"></div>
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

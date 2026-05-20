import React, { useState } from 'react';
import { useQRStore } from '../../store/qrStore';
import DynamicForm from '../forms/DynamicForm';
import CustomizationTabs from '../tabs/CustomizationTabs';
import ImageQRCustomizationTabs from '../tabs/ImageQRCustomizationTabs';
import { cn } from '../../utils/cn';
import { Sparkles } from 'lucide-react';

const aiPresets = [
  "Cyberpunk", "Luxury Gold", "Gaming", "Medical", 
  "AI Futuristic", "Glassmorphism", "Holographic", 
  "Minimal Tech", "Neon Dark"
];

const qrTypes = [
  { id: 'custom', label: 'Custom QR Code', image: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=example&color=FF0000' },
  { id: 'image', label: 'Image QR Code', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop' },
  { id: 'ai', label: 'AI Artistic QR', image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=150&h=150&fit=crop' }
];

export default function LeftPanel() {
  const { activeType, setActiveType, setAIPrompt, generateAIStyle } = useQRStore();

  return (
    <div className="flex flex-col gap-6">
      {/* QR Types */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {qrTypes.map(type => {
          const isActive = activeType === type.id;
          return (
            <button
              key={type.id}
              onClick={() => setActiveType(type.id)}
              className={cn(
                "flex flex-col items-center justify-center p-4 rounded-2xl transition-all h-[140px] cursor-pointer",
                isActive 
                  ? (type.id === 'ai' ? "bg-gradient-to-br from-[#ffe5e5] to-[#f4d4ff] shadow-sm border border-pink-200" : "bg-gradient-to-br from-purple-50 to-pink-50 shadow-sm border border-purple-200")
                  : "bg-white/80 hover:bg-slate-50 border border-transparent shadow-sm backdrop-blur-sm"
              )}
            >
              <div className="w-16 h-16 rounded-xl overflow-hidden mb-3 shadow-sm border border-white">
                <img src={type.image} alt={type.label} className="w-full h-full object-cover" />
              </div>
              <span className="text-sm font-semibold text-slate-800">{type.label}</span>
            </button>
          )
        })}
      </div>

      {/* Input Form */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white/40 relative z-10">
        <DynamicForm activeType={activeType} />
      </div>

      {/* Customization Tabs or AI Presets */}
      <div className="flex flex-col">
        {activeType === 'ai' ? (
          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-xl mt-2 border border-purple-50 relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="text-purple-500" size={20} />
              <h3 className="text-lg font-bold text-slate-800">Premium AI Styles</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {aiPresets.map(preset => (
                <button
                  key={preset}
                  onClick={() => {
                    setAIPrompt(preset);
                    setTimeout(() => generateAIStyle(), 50);
                  }}
                  className="px-4 py-2 rounded-xl border border-purple-100 bg-purple-50 hover:bg-purple-100 text-purple-700 text-sm font-semibold transition-all hover:scale-105 hover:shadow-sm cursor-pointer"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        ) : activeType === 'image' ? (
          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-xl mt-2 border border-white/40 relative z-10">
             <ImageQRCustomizationTabs />
          </div>
        ) : (
          <CustomizationTabs />
        )}
      </div>
    </div>
  );
}

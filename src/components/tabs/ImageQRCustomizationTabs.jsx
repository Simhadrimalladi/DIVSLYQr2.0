import React, { useRef } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { useQRStore } from '../../store/qrStore';
import { cn } from '../../utils/cn';
import ColorThief from 'color-thief-browser';

const tabs = [
  { id: 'background', label: 'Background' },
  { id: 'frame', label: 'Frame' },
  { id: 'logo', label: 'Logo & Text' },
  { id: 'body', label: 'Body Shape' },
  { id: 'marker', label: 'Marker Shape' }
];

export default function ImageQRCustomizationTabs() {
  const { imageActiveTab, setImageActiveTab, imageQrOptions, updateImageQrOptions, setImageQrBgUrl } = useQRStore();
  const logoFileInputRef = useRef(null);

  const handleBackgroundUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImageQrBgUrl(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        updateImageQrOptions(null, 'logo', event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Tabs.Root 
      value={tabs.some(t => t.id === imageActiveTab) ? imageActiveTab : 'background'} 
      onValueChange={setImageActiveTab} 
      className="flex flex-col w-full mt-4"
    >
      <Tabs.List className="flex gap-6 border-b border-[#e1d5cc] mb-6 overflow-x-auto custom-scrollbar pb-2">
        {tabs.map((tab) => {
          const isActive = (tabs.some(t => t.id === imageActiveTab) ? imageActiveTab : 'background') === tab.id;
          return (
            <Tabs.Trigger
              key={tab.id}
              value={tab.id}
              className={cn(
                "pb-3 text-sm font-semibold transition-all relative whitespace-nowrap outline-none",
                isActive 
                  ? "text-purple-600" 
                  : "text-slate-400 hover:text-purple-500"
              )}
            >
              {tab.label}
              {isActive && (
                <div className="absolute bottom-[-9px] left-0 w-full h-[3px] bg-purple-600 rounded-t-full" />
              )}
            </Tabs.Trigger>
          );
        })}
      </Tabs.List>

      {/* BACKGROUND TAB */}
      <Tabs.Content value="background" className="focus:outline-none">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-purple-200 rounded-2xl bg-purple-50 text-purple-700 cursor-pointer hover:bg-purple-100 transition-all font-semibold text-sm">
              <input type="file" className="hidden" accept="image/*" onChange={handleBackgroundUpload} />
              + Upload Image
            </label>
            <div className="flex flex-col gap-3">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={imageQrOptions.background.transparent}
                  onChange={(e) => updateImageQrOptions('background', 'transparent', e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-purple-600 focus:ring-purple-500"
                />
                Transparent Background
              </label>
              <div>
                <span className="text-xs font-semibold text-slate-500 mb-1 block">Blur Amount: {imageQrOptions.background.blur}px</span>
                <input 
                  type="range" min="0" max="20" 
                  value={imageQrOptions.background.blur}
                  onChange={(e) => updateImageQrOptions('background', 'blur', Number(e.target.value))}
                  className="w-full accent-purple-600"
                />
              </div>
            </div>
          </div>
        </div>
      </Tabs.Content>

      {/* FRAME TAB */}
      <Tabs.Content value="frame" className="focus:outline-none">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Border Width ({imageQrOptions.frame.width}px)</label>
            <input 
              type="range" min="0" max="20"
              value={imageQrOptions.frame.width}
              onChange={(e) => updateImageQrOptions('frame', 'width', Number(e.target.value))}
              className="w-full accent-purple-600"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Border Radius ({imageQrOptions.frame.radius}px)</label>
            <input 
              type="range" min="0" max="150"
              value={imageQrOptions.frame.radius}
              onChange={(e) => updateImageQrOptions('frame', 'radius', Number(e.target.value))}
              className="w-full accent-purple-600"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Border Color</label>
            <input 
              type="color"
              value={imageQrOptions.frame.color}
              onChange={(e) => updateImageQrOptions('frame', 'color', e.target.value)}
              className="w-full h-10 rounded-lg cursor-pointer"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-600 block mb-1">Frame Style</label>
            <select 
              value={imageQrOptions.frame.style}
              onChange={(e) => updateImageQrOptions('frame', 'style', e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm outline-none focus:border-purple-500"
            >
              <option value="none">None</option>
              <option value="default">Solid Default</option>
              <option value="neon">Neon Glow</option>
              <option value="glass">Glassmorphism</option>
              <option value="luxury">Luxury Gold</option>
            </select>
          </div>
        </div>
      </Tabs.Content>

      {/* LOGO & TEXT */}
      <Tabs.Content value="logo" className="focus:outline-none">
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex flex-col gap-3">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Upload Logo</label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => logoFileInputRef.current?.click()}
                  className="px-4 py-2 rounded-xl bg-purple-600 text-white font-semibold hover:bg-purple-700 transition"
                >
                  Choose Logo
                </button>
                <span className="text-sm text-slate-500">PNG, JPEG, SVG supported</span>
              </div>
              <input
                type="file"
                ref={logoFileInputRef}
                className="hidden"
                accept="image/*"
                onChange={handleLogoUpload}
              />
              {imageQrOptions.logo && (
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 rounded-xl overflow-hidden border border-slate-200 bg-white flex items-center justify-center">
                    <img src={imageQrOptions.logo} alt="Image QR Logo" className="w-full h-full object-contain" />
                  </div>
                  <button
                    type="button"
                    onClick={() => updateImageQrOptions(null, 'logo', '')}
                    className="px-3 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition"
                  >
                    Remove Logo
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Label Text</label>
              <input
                type="text"
                value={imageQrOptions.text}
                onChange={(e) => updateImageQrOptions(null, 'text', e.target.value)}
                placeholder="SCAN ME"
                className="w-full mt-2 px-4 py-3 rounded-2xl border border-slate-200 focus:border-purple-500 outline-none text-sm text-slate-800"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Text Color</label>
              <input
                type="color"
                value={imageQrOptions.textColor || '#000000'}
                onChange={(e) => updateImageQrOptions(null, 'textColor', e.target.value)}
                className="w-full h-10 mt-2 rounded-2xl border border-slate-200 cursor-pointer"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Logo Size ({Math.round((imageQrOptions.logoSize || 20) * 100)}%)</label>
              <input
                type="range"
                min="0.1"
                max="0.4"
                step="0.05"
                value={imageQrOptions.logoSize || 0.2}
                onChange={(e) => updateImageQrOptions(null, 'logoSize', Number(e.target.value))}
                className="w-full mt-2 accent-purple-600"
              />
            </div>
          </div>
        </div>
      </Tabs.Content>

      {/* BODY SHAPE */}
      <Tabs.Content value="body" className="focus:outline-none">
        <div className="grid grid-cols-3 gap-3">
          {['rounded', 'classy', 'fluid', 'diamond', 'pixel'].map(shape => (
            <button
              key={shape}
              onClick={() => updateImageQrOptions(null, 'bodyShape', shape)}
              className={cn(
                "py-3 rounded-xl text-sm font-semibold capitalize border transition-all",
                imageQrOptions.bodyShape === shape ? "bg-purple-50 border-purple-400 text-purple-700" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
              )}
            >
              {shape}
            </button>
          ))}
        </div>
      </Tabs.Content>

      {/* MARKER SHAPE */}
      <Tabs.Content value="marker" className="focus:outline-none">
        <div className="grid grid-cols-2 gap-3">
          {['rounded', 'futuristic', 'luxury', 'glass', 'neon'].map(shape => (
            <button
              key={shape}
              onClick={() => updateImageQrOptions(null, 'markerShape', shape)}
              className={cn(
                "py-3 rounded-xl text-sm font-semibold capitalize border transition-all",
                imageQrOptions.markerShape === shape ? "bg-purple-50 border-purple-400 text-purple-700" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
              )}
            >
              {shape}
            </button>
          ))}
        </div>
      </Tabs.Content>

    </Tabs.Root>
  );
}

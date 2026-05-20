import React, { useRef } from 'react';
import { useQRStore } from '../../store/qrStore';
import { FileImage, Trash2, ShieldAlert } from 'lucide-react';
import { cn } from '../../utils/cn';

// Pre-packaged base64-ish logo placeholders or SVG paths for presets
const socialPresets = [
  { id: 'insta', label: 'Instagram', color: '#e1306c', icon: '📸' },
  { id: 'fb', label: 'Facebook', color: '#1877f2', icon: '👥' },
  { id: 'x', label: 'X (Twitter)', color: '#000000', icon: '🐦' },
  { id: 'web', label: 'Website', color: '#10b981', icon: '🌐' },
];

// Helper to generate a simple colored SVG data URI for preset logos
const getPresetLogoUri = (presetId, color) => {
  let svg = '';
  if (presetId === 'insta') {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`;
  } else if (presetId === 'fb') {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>`;
  } else if (presetId === 'x') {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2"><path d="M4 4l11.733 16h4.267l-11.733 -16z M4 20l6.768 -6.768 M20 4l-6.768 6.768"/></svg>`;
  } else {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`;
  }
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
};

export default function LogoTab() {
  const { qrOptions, setLogo, removeLogo, updateQROptions } = useQRStore();
  const fileInputRef = useRef(null);

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setLogo(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const imageOptions = qrOptions.imageOptions || {
    hideBackgroundDots: true,
    imageSize: 0.4
  };

  return (
    <div className="space-y-6">
      {/* Upload and Status Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
        {/* Left column: Upload button / Status */}
        <div className="flex flex-col justify-center items-center p-5 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50 hover:bg-slate-100/50 transition-colors cursor-pointer" onClick={() => fileInputRef.current?.click()}>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleLogoUpload} 
            className="hidden" 
            accept="image/*" 
          />
          {qrOptions.image ? (
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex items-center justify-center p-2 mb-3">
                <img src={qrOptions.image} alt="Logo" className="w-full h-full object-contain" />
              </div>
              <span className="text-xs font-bold text-slate-800">Logo Uploaded</span>
            </div>
          ) : (
            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center mb-2">
                <FileImage size={20} className="text-purple-600" />
              </div>
              <span className="text-sm font-bold text-slate-800">Upload Image Logo</span>
              <span className="text-[11px] font-semibold text-slate-500 mt-1">Supports PNG, JPEG, SVG</span>
            </div>
          )}
        </div>

        {/* Right column: Preset brand logos */}
        <div className="space-y-3">
          <label className="text-xs font-extrabold text-slate-700 block uppercase tracking-wider">Preset Brand Logos</label>
          <div className="grid grid-cols-2 gap-2">
            {socialPresets.map((preset) => (
              <button
                key={preset.id}
                onClick={() => setLogo(getPresetLogoUri(preset.id, preset.color))}
                className="flex items-center gap-2 p-2 px-3 bg-slate-50 hover:bg-purple-50/50 hover:border-purple-200 rounded-xl border border-slate-100 transition-all text-left cursor-pointer group"
              >
                <span className="text-lg">{preset.icon}</span>
                <span className="text-xs font-semibold text-slate-700 group-hover:text-purple-700">{preset.label}</span>
              </button>
            ))}
          </div>
          {qrOptions.image && (
            <button
              onClick={removeLogo}
              className="w-full mt-2 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Trash2 size={14} />
              Remove Logo
            </button>
          )}
        </div>
      </div>

      {/* Advanced Logo Settings */}
      {qrOptions.image && (
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Logo Sizing */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-slate-700">Logo Size ({Math.round(imageOptions.imageSize * 100)}%)</label>
              </div>
              <input 
                type="range" 
                min="0.1" 
                max="0.5" 
                step="0.05"
                value={imageOptions.imageSize}
                onChange={(e) => updateQROptions('imageOptions', 'imageSize', parseFloat(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 font-semibold flex items-center gap-1">
                <ShieldAlert size={12} className="text-amber-500 shrink-0" /> Larger logos might affect readability.
              </span>
            </div>

            {/* Dots under logo */}
            <div className="flex flex-col justify-center">
              <label className="flex items-center gap-3 cursor-pointer select-none">
                <input 
                  type="checkbox" 
                  checked={imageOptions.hideBackgroundDots}
                  onChange={(e) => updateQROptions('imageOptions', 'hideBackgroundDots', e.target.checked)}
                  className="w-4.5 h-4.5 rounded border-slate-300 text-purple-600 focus:ring-purple-500 cursor-pointer"
                />
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-slate-800">Clear Space Behind Logo</span>
                  <span className="text-xs text-slate-500 font-semibold">Hides QR code dots that are behind the logo image.</span>
                </div>
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

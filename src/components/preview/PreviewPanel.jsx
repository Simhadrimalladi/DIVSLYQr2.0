import React from 'react';
import { Download, ChevronDown } from 'lucide-react';
import QRGenerator from '../qr/QRGenerator';
import ImageQRCanvas from '../qr/ImageQRCanvas';
import { useQRStore } from '../../store/qrStore';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';

export default function PreviewPanel() {
  const { qrOptions, activeType, scannabilityScore, userMessage, imageQrMessage, generateQR, clearImageMessages } = useQRStore();

  const handleDownload = (ext) => {
    if (activeType === 'image') {
      window.dispatchEvent(new CustomEvent('download-image-qr', { detail: { extension: ext } }));
    } else {
      window.dispatchEvent(new CustomEvent('download-qr', { detail: { extension: ext } }));
    }
  };

  const activeMessage = activeType === 'image' ? imageQrMessage : userMessage;

  const handleGenerate = () => {
    generateQR();
    window.setTimeout(() => clearImageMessages(), 2500);
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm p-6 flex flex-col w-full border border-slate-100">
      
      {/* QR Code Canvas Area */}
      <div className="w-full flex justify-center mb-6 h-[200px]">
        {activeType === 'image' ? <ImageQRCanvas /> : <QRGenerator />}
      </div>

      <div className="flex flex-col gap-3 mb-4">
        <button
          type="button"
          onClick={handleGenerate}
          className="w-full bg-gradient-to-r from-slate-900 to-slate-700 hover:opacity-90 text-white font-bold py-3.5 px-6 rounded-2xl transition-all"
        >
          Generate QR
        </button>
        {activeMessage && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            {activeMessage}
          </div>
        )}
        <div className="flex justify-between items-center">
          <span className="text-sm font-semibold text-slate-700">Scannability:</span>
          <span className={`text-sm font-bold ${scannabilityScore >= 80 ? 'text-[#10b981]' : scannabilityScore > 0 ? 'text-amber-500' : 'text-red-500'}`}>
            {scannabilityScore}%
          </span>
        </div>
      </div>
      <div className="w-full h-2.5 bg-[#e5e7eb] rounded-full mb-6 overflow-hidden">
        <div 
          className={`h-full rounded-full border border-white transition-all duration-500 ${scannabilityScore >= 80 ? 'bg-[#10b981]' : scannabilityScore > 0 ? 'bg-amber-500' : 'bg-red-500'}`}
          style={{ width: `${Math.max(5, scannabilityScore)}%` }}
        ></div>
      </div>

      {/* Dropdowns */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
        {/* Format Dropdown */}
        <DropdownMenu.Root>
          <DropdownMenu.Trigger className="w-full sm:flex-1 bg-white border border-slate-200 rounded-xl px-4 py-2.5 flex items-center justify-between text-sm font-semibold text-slate-800 outline-none hover:border-slate-300">
            PNG
            <ChevronDown size={16} className="text-slate-500" />
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content className="bg-white rounded-xl shadow-lg border border-slate-100 p-2 min-w-[120px] z-50">
              <DropdownMenu.Item className="px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-purple-600 rounded-lg cursor-pointer outline-none" onClick={() => handleDownload('png')}>PNG</DropdownMenu.Item>
              <DropdownMenu.Item className="px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-purple-600 rounded-lg cursor-pointer outline-none" onClick={() => handleDownload('jpeg')}>JPEG</DropdownMenu.Item>
              <DropdownMenu.Item className="px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-purple-600 rounded-lg cursor-pointer outline-none" onClick={() => handleDownload('svg')}>SVG</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>

        {/* Size Dropdown */}
        <DropdownMenu.Root>
          <DropdownMenu.Trigger className="w-full sm:flex-1 bg-white border border-slate-200 rounded-xl px-4 py-2.5 flex items-center justify-between text-sm font-semibold text-slate-800 outline-none hover:border-slate-300">
            1024px
            <ChevronDown size={16} className="text-slate-500" />
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content className="bg-white rounded-xl shadow-lg border border-slate-100 p-2 min-w-[120px] z-50">
              <DropdownMenu.Item className="px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-purple-600 rounded-lg cursor-pointer outline-none">64px</DropdownMenu.Item>
              <DropdownMenu.Item className="px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-purple-600 rounded-lg cursor-pointer outline-none">256px</DropdownMenu.Item>
              <DropdownMenu.Item className="px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-purple-600 rounded-lg cursor-pointer outline-none">1024px</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </div>

      {/* Download Button */}
      <button 
        onClick={() => handleDownload('png')}
        className="w-full bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-90 text-white font-bold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 transition-opacity"
      >
        Download your QR code
        <Download size={18} />
      </button>

    </div>
  );
}

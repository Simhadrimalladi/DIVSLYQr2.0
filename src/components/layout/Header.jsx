import React from 'react';
import { QrCode, Crown, LogIn, Menu } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-purple-600 p-2 rounded-lg text-white">
            <QrCode size={24} />
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-800">QR Generator</span>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-purple-600 transition-colors">Products</a>
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-purple-600 transition-colors">Use Cases</a>
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-purple-600 transition-colors">Pricing</a>
          <a href="#" className="text-sm font-medium text-slate-600 hover:text-purple-600 transition-colors">API</a>
        </nav>

        <div className="flex items-center gap-4">
          <button className="hidden md:flex items-center gap-2 text-sm font-medium text-amber-500 hover:text-amber-600 transition-colors">
            <Crown size={16} />
            Pricing
          </button>
          <div className="hidden md:block w-px h-6 bg-slate-200"></div>
          <button className="hidden md:flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
            <LogIn size={16} />
            Log in
          </button>
          <button className="hidden md:block bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium px-4 py-2 rounded-full transition-colors shadow-sm shadow-purple-200">
            Sign up
          </button>
          <button className="md:hidden text-slate-600">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}

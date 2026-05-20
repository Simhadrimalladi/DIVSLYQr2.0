import React from 'react';
import { useQRStore } from '../../store/qrStore';
import { cn } from '../../utils/cn';
import { Globe, Calendar, Contact, Tag, Briefcase } from 'lucide-react';

const categories = [
  { id: 'url', label: 'URL', icon: Globe },
  { id: 'event', label: 'Events', icon: Calendar },
  { id: 'vcard', label: 'Vcard Plus', icon: Contact },
  { id: 'coupon', label: 'Coupons', icon: Tag },
  { id: 'business', label: 'Business Page', icon: Briefcase },
];

export default function CategoryNav() {
  const { selectedCategory, setCategory } = useQRStore();

  return (
    <div className="relative w-full overflow-hidden bg-[#f9f5f1] p-2 rounded-2xl border border-white/50">
      <div className="flex flex-wrap items-center gap-2 justify-center w-full">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={cn(
                "flex min-w-[90px] flex-1 basis-[110px] flex-col items-center justify-center gap-1.5 py-3 rounded-xl transition-all border cursor-pointer",
                isActive 
                  ? "border-[#e85c41] text-[#e85c41] bg-white shadow-sm" 
                  : "text-slate-700 hover:bg-white/50 border-transparent hover:text-black"
              )}
            >
              <Icon size={20} strokeWidth={1.5} />
              <span className="text-[11px] font-semibold leading-4 text-center">{cat.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

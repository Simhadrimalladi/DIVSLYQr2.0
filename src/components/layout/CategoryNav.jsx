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
    <div className="relative w-full overflow-hidden flex items-center bg-[#f9f5f1] p-2 rounded-2xl border border-white/50">
      <div className="flex items-center gap-4 justify-around w-full">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = selectedCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={cn(
                "flex flex-col items-center justify-center gap-1.5 flex-1 py-3 rounded-xl transition-all border cursor-pointer",
                isActive 
                  ? "border-[#e85c41] text-[#e85c41] bg-white shadow-sm" 
                  : "text-slate-700 hover:bg-white/50 border-transparent hover:text-black"
              )}
            >
              <Icon size={22} strokeWidth={1.5} />
              <span className="text-[12px] font-semibold">{cat.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

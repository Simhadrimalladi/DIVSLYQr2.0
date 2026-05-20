import React from 'react';
import { useQRStore } from '../../store/qrStore';
import { MoreHorizontal, Check } from 'lucide-react';
import { cn } from '../../utils/cn';

const mockTemplates = [
  { id: 't1', bg: 'bg-gradient-to-tr from-indigo-600 via-pink-500 to-amber-500', dots: 'bg-white', iconColor: 'text-pink-600' }, // Purple/Insta gradient
  { id: 't2', bg: 'bg-[#0d0915] border border-pink-500/30', dots: 'bg-pink-500', iconColor: 'text-cyan-400' }, // Cyberpunk Neon
  { id: 't3', bg: 'bg-white border border-blue-500/20', dots: 'bg-blue-600', iconColor: 'text-blue-600' }, // Corporate White/FB
  { id: 't4', bg: 'bg-[#18181b] border border-zinc-700', dots: 'bg-zinc-100', iconColor: 'text-zinc-950' }, // Pitch Black/Minimal
  { id: 't5', bg: 'bg-[#05180f] border border-emerald-500/30', dots: 'bg-emerald-400', iconColor: 'text-emerald-500' }, // Eco Green Luxury
];

const templateConfigs = {
  t1: {
    dotsOptions: {
      color: '#6366f1',
      type: 'extra-rounded',
      gradient: {
        type: 'linear',
        rotation: 0.785,
        colorStops: [
          { offset: 0, color: '#6366f1' },
          { offset: 1, color: '#ec4899' }
        ]
      }
    },
    backgroundOptions: {
      color: '#ffffff',
      gradient: null
    },
    cornersSquareOptions: {
      color: '#6366f1',
      type: 'extra-rounded'
    },
    cornersDotOptions: {
      color: '#ec4899',
      type: 'dot'
    }
  },
  t2: {
    dotsOptions: {
      color: '#ec4899',
      type: 'rounded',
      gradient: {
        type: 'linear',
        rotation: 0.785,
        colorStops: [
          { offset: 0, color: '#d946ef' },
          { offset: 1, color: '#06b6d4' }
        ]
      }
    },
    backgroundOptions: {
      color: '#0d0915',
      gradient: null
    },
    cornersSquareOptions: {
      color: '#d946ef',
      type: 'extra-rounded'
    },
    cornersDotOptions: {
      color: '#06b6d4',
      type: 'dot'
    }
  },
  t3: {
    dotsOptions: {
      color: '#1d4ed8',
      type: 'classy',
      gradient: null
    },
    backgroundOptions: {
      color: '#ffffff',
      gradient: null
    },
    cornersSquareOptions: {
      color: '#1d4ed8',
      type: 'square'
    },
    cornersDotOptions: {
      color: '#1d4ed8',
      type: 'square'
    }
  },
  t4: {
    dotsOptions: {
      color: '#09090b',
      type: 'square',
      gradient: null
    },
    backgroundOptions: {
      color: '#ffffff',
      gradient: null
    },
    cornersSquareOptions: {
      color: '#09090b',
      type: 'square'
    },
    cornersDotOptions: {
      color: '#09090b',
      type: 'square'
    }
  },
  t5: {
    dotsOptions: {
      color: '#10b981',
      type: 'rounded',
      gradient: {
        type: 'linear',
        rotation: 0.785,
        colorStops: [
          { offset: 0, color: '#059669' },
          { offset: 1, color: '#34d399' }
        ]
      }
    },
    backgroundOptions: {
      color: '#05180f',
      gradient: null
    },
    cornersSquareOptions: {
      color: '#059669',
      type: 'extra-rounded'
    },
    cornersDotOptions: {
      color: '#34d399',
      type: 'dot'
    }
  }
};

const AbstractQR = ({ template }) => (
  <div className={`w-[60px] h-[60px] rounded-lg p-1.5 flex flex-col justify-between relative ${template.bg}`}>
    <div className="flex justify-between">
      <div className={`w-3 h-3 rounded-sm ${template.dots}`}></div>
      <div className={`w-3 h-3 rounded-sm ${template.dots}`}></div>
    </div>
    <div className="flex justify-between">
      <div className={`w-3 h-3 rounded-sm ${template.dots}`}></div>
      <div className="w-3 h-3 flex gap-[2px] flex-wrap">
        <div className={`w-1 h-1 rounded-[1px] ${template.dots}`}></div>
        <div className={`w-1 h-1 rounded-[1px] ${template.dots}`}></div>
        <div className={`w-1 h-1 rounded-[1px] ${template.dots}`}></div>
      </div>
    </div>
    {/* Center Logo Placeholder */}
    <div className="absolute inset-0 flex items-center justify-center">
      <div className={`w-3 h-3 bg-white rounded-full flex items-center justify-center shadow-sm`}>
        <div className={`w-1.5 h-1.5 rounded-full ${template.iconColor} bg-current`}></div>
      </div>
    </div>
  </div>
);

export default function TemplatesTab() {
  const { applyTemplate, activeTemplateId } = useQRStore();

  return (
    <div className="flex gap-4 overflow-x-auto custom-scrollbar pb-2">
      {mockTemplates.map((t) => {
        const isSelected = activeTemplateId === t.id;
        return (
          <button
            key={t.id}
            onClick={() => applyTemplate(t.id, templateConfigs[t.id])}
            className={cn(
              "w-[90px] h-[90px] bg-[#1a1a1c] rounded-2xl flex items-center justify-center shrink-0 border-2 transition-all shadow-md relative group cursor-pointer",
              isSelected 
                ? "border-purple-600 ring-2 ring-purple-600/30 scale-105 bg-[#252528]" 
                : "border-transparent hover:border-slate-500 hover:scale-102"
            )}
          >
            <AbstractQR template={t} />
            {isSelected && (
              <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center shadow-sm border border-white">
                <Check size={12} className="text-white" strokeWidth={3} />
              </div>
            )}
          </button>
        );
      })}

      {/* More */}
      <button className="w-[90px] h-[90px] bg-[#1a1a1c] rounded-2xl flex items-center justify-center shrink-0 border-2 border-transparent hover:border-slate-500 hover:scale-102 transition-all shadow-md cursor-pointer">
        <MoreHorizontal size={32} className="text-white" />
      </button>
    </div>
  );
}

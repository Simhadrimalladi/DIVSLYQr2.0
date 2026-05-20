import React from 'react';
import { useQRStore } from '../../store/qrStore';
import { cn } from '../../utils/cn';

const dotTypes = ['rounded', 'dots', 'classy', 'classy-rounded', 'square', 'extra-rounded'];
const cornerSquareTypes = ['dot', 'square', 'extra-rounded'];
const cornerDotTypes = ['dot', 'square'];

const SelectGroup = ({ title, options, value, onChange }) => (
  <div className="space-y-3">
    <label className="text-sm font-medium text-slate-700">{title}</label>
    <div className="grid grid-cols-3 gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={cn(
            "p-2 text-xs font-medium rounded-lg border capitalize transition-all",
            value === opt
              ? "border-purple-600 bg-purple-50 text-purple-700 shadow-sm"
              : "border-slate-200 text-slate-600 hover:border-purple-300 hover:bg-slate-50"
          )}
        >
          {opt.replace('-', ' ')}
        </button>
      ))}
    </div>
  </div>
);

export default function ShapesTab() {
  const { qrOptions, updateQROptions } = useQRStore();

  return (
    <div className="space-y-6">
      <SelectGroup
        title="Body Shape"
        options={dotTypes}
        value={qrOptions.dotsOptions.type}
        onChange={(val) => updateQROptions('dotsOptions', 'type', val)}
      />
      <SelectGroup
        title="Eye Frame Shape"
        options={cornerSquareTypes}
        value={qrOptions.cornersSquareOptions.type}
        onChange={(val) => updateQROptions('cornersSquareOptions', 'type', val)}
      />
      <SelectGroup
        title="Eye Ball Shape"
        options={cornerDotTypes}
        value={qrOptions.cornersDotOptions.type}
        onChange={(val) => updateQROptions('cornersDotOptions', 'type', val)}
      />
    </div>
  );
}

import React from 'react';
import { useQRStore } from '../../store/qrStore';
import { ChromePicker } from 'react-color';
import * as Popover from '@radix-ui/react-popover';

const ColorPicker = ({ label, color, onChange }) => (
  <div className="flex flex-col gap-2">
    <label className="text-sm font-medium text-slate-700">{label}</label>
    <Popover.Root>
      <Popover.Trigger asChild>
        <button className="w-full h-10 rounded-xl border border-slate-200 shadow-sm flex items-center px-3 gap-3 hover:border-purple-500 transition-colors">
          <div className="w-6 h-6 rounded-md shadow-sm border border-slate-200" style={{ backgroundColor: color }} />
          <span className="text-sm text-slate-600">{color}</span>
        </button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content className="z-50" sideOffset={5}>
          <ChromePicker color={color} onChange={(c) => onChange(c.hex)} />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  </div>
);

export default function ColorsTab() {
  const { qrOptions, updateQROptions } = useQRStore();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ColorPicker
          label="Foreground Color (Dots)"
          color={qrOptions.dotsOptions.color}
          onChange={(color) => updateQROptions('dotsOptions', 'color', color)}
        />
        <ColorPicker
          label="Background Color"
          color={qrOptions.backgroundOptions.color}
          onChange={(color) => updateQROptions('backgroundOptions', 'color', color)}
        />
        <ColorPicker
          label="Corner Square Color"
          color={qrOptions.cornersSquareOptions.color}
          onChange={(color) => updateQROptions('cornersSquareOptions', 'color', color)}
        />
        <ColorPicker
          label="Corner Dot Color"
          color={qrOptions.cornersDotOptions.color}
          onChange={(color) => updateQROptions('cornersDotOptions', 'color', color)}
        />
      </div>
    </div>
  );
}

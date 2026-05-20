import React from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import { useQRStore } from '../../store/qrStore';
import { cn } from '../../utils/cn';

// Subcomponents for tabs
import TemplatesTab from './TemplatesTab';
import FrameTab from './FrameTab';
import LogoTab from './LogoTab';
import ColorsTab from './ColorsTab';
import ShapesTab from './ShapesTab';
import BackgroundsTab from './BackgroundsTab';

const tabs = [
  { id: 'templates', label: 'Templates' },
  { id: 'frames', label: 'Frames' },
  { id: 'logo', label: 'Logo & Text' },
  { id: 'colors', label: 'Colors' },
  { id: 'shapes', label: 'Shapes' },
  { id: 'backgrounds', label: 'Backgrounds' }
];

export default function CustomizationTabs() {
  const { activeTab, setActiveTab } = useQRStore();

  return (
    <Tabs.Root 
      value={activeTab === 'background' || activeTab === 'frame' || activeTab === 'body' || activeTab === 'marker' ? 'templates' : activeTab} // default mapping if switched from old
      onValueChange={setActiveTab} 
      className="flex flex-col w-full mt-4"
    >
      <Tabs.List className="flex gap-6 border-b border-[#e1d5cc] mb-6 overflow-x-auto custom-scrollbar">
        {tabs.map((tab) => {
          const isActive = (activeTab === 'background' || activeTab === 'frame' || activeTab === 'body' || activeTab === 'marker' ? 'templates' : activeTab) === tab.id;
          return (
            <Tabs.Trigger
              key={tab.id}
              value={tab.id}
              className={cn(
                "pb-3 text-sm font-semibold transition-all relative whitespace-nowrap outline-none",
                isActive 
                  ? "text-[#7b516b]" 
                  : "text-[#b29f93] hover:text-[#7b516b]"
              )}
            >
              {tab.label}
              {isActive && (
                <div className="absolute bottom-[-1px] left-0 w-full h-[3px] bg-[#7b516b] rounded-t-full" />
              )}
            </Tabs.Trigger>
          );
        })}
      </Tabs.List>

      <Tabs.Content value="templates" className="focus:outline-none">
        <TemplatesTab />
      </Tabs.Content>
      <Tabs.Content value="frames" className="focus:outline-none">
        <FrameTab />
      </Tabs.Content>
      <Tabs.Content value="logo" className="focus:outline-none">
        <LogoTab />
      </Tabs.Content>
      <Tabs.Content value="colors" className="focus:outline-none">
        <ColorsTab />
      </Tabs.Content>
      <Tabs.Content value="shapes" className="focus:outline-none">
        <ShapesTab />
      </Tabs.Content>
      <Tabs.Content value="backgrounds" className="focus:outline-none">
        <BackgroundsTab />
      </Tabs.Content>
    </Tabs.Root>
  );
}

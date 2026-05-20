import React, { useEffect } from 'react';
import { useQRStore } from './store/qrStore';
import CategoryNav from './components/layout/CategoryNav';
import LeftPanel from './components/layout/LeftPanel';
import PreviewPanel from './components/preview/PreviewPanel';

function App() {
  const { formData, selectedCategory, getQRData, updateQROptions } = useQRStore();

  useEffect(() => {
    // Whenever relevant form data changes, update the QR data in options
    const newQrData = getQRData();
    updateQROptions(null, 'data', newQrData);
  }, [formData, selectedCategory, getQRData, updateQROptions]);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 sm:p-8 font-sans">
      <div className="w-full max-w-[1200px] bg-[#f4ebe1] rounded-[2rem] p-4 sm:p-8 shadow-sm flex flex-col gap-6 mx-auto">
        <CategoryNav />
        
        <div className="flex flex-col-reverse lg:flex-row gap-6">
          <div className="flex-1 flex flex-col gap-6">
            <LeftPanel />
          </div>
          
          <div className="w-full lg:w-[320px] xl:w-[360px] shrink-0">
            <div className="sticky top-8">
              <PreviewPanel />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

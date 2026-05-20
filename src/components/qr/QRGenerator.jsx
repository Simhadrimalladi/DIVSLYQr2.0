import React, { useLayoutEffect, useEffect, useRef } from 'react';
import QRCodeStyling from 'qr-code-styling';
import { useQRStore } from '../../store/qrStore';

export default function QRGenerator() {
  const { qrOptions, frameOptions } = useQRStore();
  const ref = useRef(null);
  const qrCode = useRef(null);

  // Dynamic preview size based on frame style
  const hasFrame = frameOptions && frameOptions.style !== 'none';
  const previewQRSize = hasFrame ? 140 : 180;

  useLayoutEffect(() => {
    if (!ref.current) return;

    qrCode.current = new QRCodeStyling({
      width: previewQRSize,
      height: previewQRSize,
      ...qrOptions,
      margin: 0,
    });

    ref.current.innerHTML = '';
    qrCode.current.append(ref.current);

    return () => {
      if (ref.current) {
        ref.current.innerHTML = '';
      }
      qrCode.current = null;
    };
  }, [previewQRSize, frameOptions?.style]);

  useEffect(() => {
    if (qrCode.current) {
      // Create a copy of options for update to adjust preview size dynamically
      const previewOptions = {
        ...qrOptions,
        width: previewQRSize,
        height: previewQRSize,
        margin: 5
      };
      qrCode.current.update(previewOptions);
    }
  }, [qrOptions, previewQRSize, frameOptions?.style]);

  useEffect(() => {
    const handleDownload = async (e) => {
      const extension = e.detail.extension;
      if (!qrCode.current) return;

      // 1. Get raw QR canvas at high resolution
      const exportSize = 1024;
      const tempQr = new QRCodeStyling({
        ...qrOptions,
        width: exportSize,
        height: exportSize,
        margin: 20
      });

      // Render to temporary container to trigger drawing
      const tempDiv = document.createElement('div');
      tempQr.append(tempDiv);

      // Wait a tiny bit for render
      await new Promise(r => setTimeout(r, 150));

      const rawCanvas = tempDiv.querySelector('canvas');
      if (!rawCanvas) return;

      // If no frame is selected, just download standard QR
      if (!frameOptions || frameOptions.style === 'none') {
        tempQr.download({
          extension: extension,
          name: 'qr-code'
        });
        return;
      }

      // 2. Composite QR and Frame on high-res canvas
      const compositeCanvas = document.createElement('canvas');
      const ctx = compositeCanvas.getContext('2d');
      compositeCanvas.width = 1024;
      compositeCanvas.height = 1024;

      const { style, text, color } = frameOptions;

      // Draw background/frame
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 1024, 1024);

      if (style === 'frame1') {
        // Bottom Label: Full colored background card
        ctx.fillStyle = color;
        // Rounded card
        ctx.beginPath();
        ctx.roundRect(40, 40, 944, 944, 48);
        ctx.fill();

        // White background for QR code
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.roundRect(80, 80, 864, 720, 32);
        ctx.fill();

        // Draw QR code inside white box
        ctx.drawImage(rawCanvas, 132, 120, 760, 640);

        // Draw button
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.roundRect(280, 830, 464, 90, 45);
        ctx.fill();

        // Draw Text
        ctx.fillStyle = color;
        ctx.font = 'bold 36px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text || 'SCAN ME', 512, 875);

      } else if (style === 'frame2') {
        // Top Label: Full colored background card
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(40, 40, 944, 944, 48);
        ctx.fill();

        // Button at top
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.roundRect(280, 90, 464, 90, 45);
        ctx.fill();

        // Text
        ctx.fillStyle = color;
        ctx.font = 'bold 36px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text || 'SCAN ME', 512, 135);

        // White background for QR code
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.roundRect(80, 220, 864, 720, 32);
        ctx.fill();

        // Draw QR
        ctx.drawImage(rawCanvas, 132, 260, 760, 640);

      } else if (style === 'frame3') {
        // Pill Bottom: White card with colored bottom pill
        ctx.lineWidth = 16;
        ctx.strokeStyle = color;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.roundRect(40, 40, 944, 944, 48);
        ctx.fill();
        ctx.stroke();

        // Draw QR
        ctx.drawImage(rawCanvas, 132, 100, 760, 680);

        // Draw bottom bar
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(40, 840, 944, 144, { bl: 48, br: 48, tl: 0, tr: 0 });
        ctx.fill();

        // Text
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text || 'SCAN ME', 512, 912);

      } else if (style === 'frame4') {
        // Basic Card: Standard border with text
        ctx.lineWidth = 16;
        ctx.strokeStyle = color;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.roundRect(40, 40, 944, 944, 48);
        ctx.fill();
        ctx.stroke();

        // Draw QR
        ctx.drawImage(rawCanvas, 132, 80, 760, 720);

        // Text
        ctx.fillStyle = color;
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text || 'SCAN ME', 512, 880);
      }

      // Download composite canvas
      const link = document.createElement('a');
      link.download = `qr-code-framed.${extension}`;
      link.href = compositeCanvas.toDataURL(`image/${extension === 'svg' ? 'png' : extension}`);
      link.click();
    };

    window.addEventListener('download-qr', handleDownload);
    return () => window.removeEventListener('download-qr', handleDownload);
  }, [qrOptions, frameOptions]);

  const renderQRContent = () => {
    const qrEl = (
      <div 
        ref={ref} 
        className="flex items-center justify-center overflow-hidden bg-white rounded-lg" 
        style={{ 
          width: previewQRSize, 
          height: previewQRSize,
        }} 
      />
    );

    if (!frameOptions || frameOptions.style === 'none') {
      return (
        <div className="flex items-center justify-center bg-white p-3 rounded-2xl shadow-sm border border-slate-100/80">
          {qrEl}
        </div>
      );
    }

    const { style, text, color } = frameOptions;
    
    switch (style) {
      case 'frame1': // Bottom Label
        return (
          <div 
            className="flex flex-col items-center p-3 rounded-2xl shadow-md border-2 transition-all duration-300 animate-in fade-in zoom-in-95"
            style={{ borderColor: color, backgroundColor: color }}
          >
            <div className="bg-white p-2.5 rounded-xl flex items-center justify-center">
              {qrEl}
            </div>
            <div className="mt-2.5 px-6 py-1.5 rounded-full bg-white shadow-sm flex items-center justify-center w-full max-w-[150px] overflow-hidden text-ellipsis">
              <span className="text-[10px] font-extrabold tracking-wider uppercase whitespace-nowrap block" style={{ color: color }}>
                {text || 'SCAN ME'}
              </span>
            </div>
          </div>
        );

      case 'frame2': // Top Label
        return (
          <div 
            className="flex flex-col items-center p-3 rounded-2xl shadow-md border-2 transition-all duration-300 animate-in fade-in zoom-in-95"
            style={{ borderColor: color, backgroundColor: color }}
          >
            <div className="mb-2.5 px-6 py-1.5 rounded-full bg-white shadow-sm flex items-center justify-center w-full max-w-[150px] overflow-hidden text-ellipsis">
              <span className="text-[10px] font-extrabold tracking-wider uppercase whitespace-nowrap block" style={{ color: color }}>
                {text || 'SCAN ME'}
              </span>
            </div>
            <div className="bg-white p-2.5 rounded-xl flex items-center justify-center">
              {qrEl}
            </div>
          </div>
        );

      case 'frame3': // Pill Bottom
        return (
          <div 
            className="flex flex-col items-center rounded-2xl shadow-md overflow-hidden border-3 transition-all duration-300 animate-in fade-in zoom-in-95 bg-white"
            style={{ borderColor: color }}
          >
            <div className="p-3">
              {qrEl}
            </div>
            <div 
              className="w-full py-2.5 flex items-center justify-center px-4 overflow-hidden text-ellipsis"
              style={{ backgroundColor: color }}
            >
              <span className="text-[10px] font-extrabold tracking-wider uppercase text-white whitespace-nowrap block">
                {text || 'SCAN ME'}
              </span>
            </div>
          </div>
        );

      case 'frame4': // Basic Card
        return (
          <div 
            className="flex flex-col items-center p-3 rounded-2xl shadow-md border-3 transition-all duration-300 animate-in fade-in zoom-in-95 bg-white"
            style={{ borderColor: color }}
          >
            <div className="p-1">
              {qrEl}
            </div>
            <span className="text-[10px] font-extrabold tracking-wider uppercase mt-2.5 px-3 overflow-hidden text-ellipsis whitespace-nowrap block max-w-[160px]" style={{ color: color }}>
              {text || 'SCAN ME'}
            </span>
          </div>
        );

      default:
        return qrEl;
    }
  };

  return (
    <div key={frameOptions?.style} className="flex items-center justify-center min-h-[220px]">
      {renderQRContent()}
    </div>
  );
}

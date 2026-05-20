import React, { useEffect, useRef, useState, useCallback } from 'react';
import QRCode from 'qrcode';
import jsQR from 'jsqr';
import { useQRStore } from '../../store/qrStore';

export default function ImageQRCanvas() {
  const canvasRef = useRef(null);
  const { getQRData, formData, selectedCategory, imageQrBgUrl, imageQrOptions, imageQrGeneratedAt, setScannabilityScore } = useQRStore();
  const [qrMatrix, setQrMatrix] = useState(null);
  const [logoImage, setLogoImage] = useState(null);

  // 1. Generate Raw QR Matrix
  useEffect(() => {
    try {
      const data = getQRData() || 'https://google.com';
      const qr = QRCode.create(data, { errorCorrectionLevel: 'H' });
      setQrMatrix(qr.modules);
    } catch (err) {
      console.error('QR generation error:', err);
    }
  }, [getQRData, formData, selectedCategory, imageQrGeneratedAt]);

  // Compute a visual contrast-based fallback score when jsQR fails
  const computeVisualScore = useCallback((ctx, size, matrixSize, margin, cellSize) => {
    try {
      let totalSamples = 0;
      let goodContrastSamples = 0;

      // Helper to get brightness
      const getBrightness = (x, y) => {
        if (x < 0 || x >= size || y < 0 || y >= size) return null;
        const p = ctx.getImageData(x, y, 1, 1).data;
        return (p[0] * 299 + p[1] * 587 + p[2] * 114) / 1000;
      };

      // 1. Check finder pattern centers (must be dark)
      const finderCenters = [
        { mx: 3, my: 3 },
        { mx: matrixSize - 4, my: 3 },
        { mx: 3, my: matrixSize - 4 },
      ];
      let finderScore = 0;
      for (const fc of finderCenters) {
        const cx = (fc.mx + margin) * cellSize + cellSize / 2;
        const cy = (fc.my + margin) * cellSize + cellSize / 2;
        const b = getBrightness(cx, cy);
        if (b !== null) {
          if (b < 80) finderScore += 25;
          else if (b < 140) finderScore += 12;
        }
      }

      // 2. Sample data module contrast across the QR
      const sampleCoords = [
        { x: 10, y: 10 }, { x: 12, y: 8 }, { x: 8, y: 12 },
        { x: Math.floor(matrixSize / 2), y: Math.floor(matrixSize / 2) },
        { x: matrixSize - 10, y: matrixSize - 10 },
        { x: matrixSize - 8, y: 10 }, { x: 10, y: matrixSize - 8 },
      ];

      for (const pt of sampleCoords) {
        const cx = (pt.x + margin) * cellSize + cellSize / 2;
        const cy = (pt.y + margin) * cellSize + cellSize / 2;
        const centerB = getBrightness(cx, cy);
        const rightB = getBrightness(cx + cellSize, cy);
        const downB = getBrightness(cx, cy + cellSize);

        if (centerB !== null) {
          totalSamples++;
          // A module should be clearly dark or clearly light
          const isDark = centerB < 128;
          let localContrast = 0;
          let count = 0;
          if (rightB !== null) { localContrast += Math.abs(centerB - rightB); count++; }
          if (downB !== null) { localContrast += Math.abs(centerB - downB); count++; }
          const avgContrast = count > 0 ? localContrast / count : 0;
          if (avgContrast > 50) goodContrastSamples++;
        }
      }

      let moduleScore = totalSamples > 0 ? Math.round((goodContrastSamples / totalSamples) * 35) : 20;

      // 3. Background brightness check (background should be reasonably light for dark modules)
      const bgSamples = [
        [Math.floor(size * 0.1), Math.floor(size * 0.1)],
        [Math.floor(size * 0.9), Math.floor(size * 0.1)],
        [Math.floor(size * 0.1), Math.floor(size * 0.9)],
      ];
      let bgBrightness = 0;
      for (const [bx, by] of bgSamples) {
        const b = getBrightness(bx, by);
        if (b !== null) bgBrightness += b;
      }
      const avgBg = bgBrightness / bgSamples.length;
      const bgScore = avgBg > 160 ? 40 : avgBg > 100 ? 25 : 15;

      return Math.min(100, finderScore + moduleScore + bgScore);
    } catch (e) {
      // If visual scoring itself fails (e.g., tainted canvas), return a baseline
      // H-level ECC can recover from ~30% damage, so baseline is 35
      return 35;
    }
  }, []);

  useEffect(() => {
    if (!imageQrOptions.logo) {
      setLogoImage(null);
      return;
    }

    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => setLogoImage(image);
    image.onerror = () => setLogoImage(null);
    image.src = imageQrOptions.logo;
  }, [imageQrOptions.logo]);

  // 2. Render Canvas
  useEffect(() => {
    if (!qrMatrix || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const size = 1024;
    canvas.width = size;
    canvas.height = size;

    const render = async () => {
      // Clear
      ctx.clearRect(0, 0, size, size);
      ctx.globalCompositeOperation = 'source-over';

      // Draw Background
      if (imageQrBgUrl) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        await new Promise((resolve) => {
          img.onload = resolve;
          img.onerror = () => {
            // If image fails (e.g., CORS), just resolve and continue with solid background
            resolve();
          };
          img.src = imageQrBgUrl;
        });

        if (img.width) {
          const imgRatio = img.width / img.height;
          let drawWidth = size;
          let drawHeight = size;
          let offsetX = 0;
          let offsetY = 0;

          if (imgRatio > 1) {
            drawWidth = size * imgRatio;
            offsetX = (size - drawWidth) / 2;
          } else {
            drawHeight = size / imgRatio;
            offsetY = (size - drawHeight) / 2;
          }

          ctx.filter = `blur(${imageQrOptions.background.blur}px)`;
          ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
          ctx.filter = 'none';
        }

        // Strong white overlay to ensure modules remain visible and scannable
        ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.fillRect(0, 0, size, size);
      } else {
        // Always use white background for scanability; transparent mode can be handled at export layer if needed
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, size, size);
      }

      // QR Matrix setup
      const matrixSize = qrMatrix.size;
      const margin = 4; // Standard QR quiet zone
      const totalModules = matrixSize + margin * 2;
      const cellSize = size / totalModules;

      const getModule = (x, y) => {
        if (x < 0 || x >= matrixSize || y < 0 || y >= matrixSize) return false;
        return qrMatrix.data[y * matrixSize + x];
      };

      const isFinderPattern = (x, y) => {
        return (x < 7 && y < 7) || (x >= matrixSize - 7 && y < 7) || (x < 7 && y >= matrixSize - 7);
      };

      const isNearFinder = (x, y) => {
        // 1-module separator around each finder (8x8 zone)
        return (x < 8 && y < 8) || (x >= matrixSize - 8 && y < 8) || (x < 8 && y >= matrixSize - 8);
      };

      // STEP 1: Draw white protection zones behind finder patterns.
      // This guarantees the required quiet-zone contrast even with busy backgrounds.
      const drawFinderProtection = (startX, startY) => {
        const dx = (startX + margin - 1) * cellSize;
        const dy = (startY + margin - 1) * cellSize;
        const pSize = 9 * cellSize;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        if (imageQrOptions.markerShape === 'rounded') {
          ctx.roundRect(dx, dy, pSize, pSize, cellSize * 2.5);
        } else {
          ctx.rect(dx, dy, pSize, pSize);
        }
        ctx.fill();
      };

      drawFinderProtection(0, 0);
      drawFinderProtection(matrixSize - 7, 0);
      drawFinderProtection(0, matrixSize - 7);

      // STEP 2: Draw Data Modules (skip finder patterns and their 1-module separators)
      for (let y = 0; y < matrixSize; y++) {
        for (let x = 0; x < matrixSize; x++) {
          if (!getModule(x, y)) continue;
          if (isFinderPattern(x, y)) continue;
          if (isNearFinder(x, y)) continue; // respect separator

          const drawX = (x + margin) * cellSize;
          const drawY = (y + margin) * cellSize;

          // Sample background for adaptive contrast
          let brightness = 180;
          try {
            const pixel = ctx.getImageData(drawX + cellSize / 2, drawY + cellSize / 2, 1, 1).data;
            brightness = (pixel[0] * 299 + pixel[1] * 587 + pixel[2] * 114) / 1000;
          } catch (e) {
            // Canvas may be tainted; assume mid brightness
          }

          const isDarkBg = brightness < 110;

          // If background is dark, place a small white halo so the black module pops
          if (isDarkBg) {
            const haloPad = cellSize * 0.12;
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(drawX - haloPad, drawY - haloPad, cellSize + haloPad * 2, cellSize + haloPad * 2);
          }

          // Use fully opaque near-black for maximum scan safety
          ctx.fillStyle = '#000000';

          const shape = imageQrOptions.bodyShape;
          const moduleInset = cellSize * 0.08;
          const modSize = cellSize - moduleInset * 2;
          const modX = drawX + moduleInset;
          const modY = drawY + moduleInset;

          if (shape === 'fluid') {
            // Circle
            const cx = drawX + cellSize / 2;
            const cy = drawY + cellSize / 2;
            ctx.beginPath();
            ctx.arc(cx, cy, modSize / 2, 0, Math.PI * 2);
            ctx.fill();
          } else if (shape === 'diamond') {
            // Rotated square
            const cx = drawX + cellSize / 2;
            const cy = drawY + cellSize / 2;
            const r = modSize / 2;
            ctx.beginPath();
            ctx.moveTo(cx, cy - r);
            ctx.lineTo(cx + r, cy);
            ctx.lineTo(cx, cy + r);
            ctx.lineTo(cx - r, cy);
            ctx.closePath();
            ctx.fill();
          } else {
            // Rounded / Classy / Pixel (square)
            const radius = shape === 'rounded' ? cellSize * 0.35 : shape === 'classy' ? cellSize * 0.15 : 0;
            ctx.beginPath();
            if (typeof ctx.roundRect === 'function') {
              ctx.roundRect(modX, modY, modSize, modSize, radius);
            } else {
              // Fallback for older browsers
              ctx.rect(modX, modY, modSize, modSize);
            }
            ctx.fill();
          }
        }
      }

      // STEP 3: Draw Finder Patterns with guaranteed contrast
      const drawFinder = (startX, startY) => {
        const dx = (startX + margin) * cellSize;
        const dy = (startY + margin) * cellSize;
        const fSize = 7 * cellSize;
        const mShape = imageQrOptions.markerShape;

        if (mShape === 'minimal') {
          // Just inner solid block
          ctx.fillStyle = '#000000';
          ctx.fillRect(dx + 2 * cellSize, dy + 2 * cellSize, 3 * cellSize, 3 * cellSize);
          return;
        }

        const outerRad = mShape === 'rounded' || mShape === 'glass' || mShape === 'neon' ? cellSize * 2 : 0;

        // Draw outer solid square
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        if (outerRad > 0 && typeof ctx.roundRect === 'function') {
          ctx.roundRect(dx, dy, fSize, fSize, outerRad);
        } else {
          ctx.rect(dx, dy, fSize, fSize);
        }
        ctx.fill();

        // Cut out inner white square using destination-out
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        if (outerRad > 0 && typeof ctx.roundRect === 'function') {
          const innerRad = Math.max(0, outerRad - cellSize);
          ctx.roundRect(dx + cellSize, dy + cellSize, fSize - 2 * cellSize, fSize - 2 * cellSize, innerRad);
        } else {
          ctx.rect(dx + cellSize, dy + cellSize, fSize - 2 * cellSize, fSize - 2 * cellSize);
        }
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';

        // Draw inner solid dot
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        const innerDotRad = mShape === 'rounded' ? cellSize * 0.5 : 0;
        if (innerDotRad > 0 && typeof ctx.roundRect === 'function') {
          ctx.roundRect(dx + 2 * cellSize, dy + 2 * cellSize, 3 * cellSize, 3 * cellSize, innerDotRad);
        } else {
          ctx.rect(dx + 2 * cellSize, dy + 2 * cellSize, 3 * cellSize, 3 * cellSize);
        }
        ctx.fill();

        // Shape-specific accents
        if (mShape === 'glass') {
          ctx.strokeStyle = 'rgba(0,0,0,0.25)';
          ctx.lineWidth = 1;
          ctx.strokeRect(dx, dy, fSize, fSize);
        } else if (mShape === 'neon') {
          ctx.save();
          ctx.shadowColor = '#000000';
          ctx.shadowBlur = cellSize * 1.5;
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = 2;
          ctx.strokeRect(dx, dy, fSize, fSize);
          ctx.restore();
        }
      };

      drawFinder(0, 0);
      drawFinder(matrixSize - 7, 0);
      drawFinder(0, matrixSize - 7);

      // STEP 5: Logo and Text overlay
      if (logoImage) {
        const logoScale = imageQrOptions.logoSize || 0.2;
        const logoSize = size * logoScale;
        const logoX = (size - logoSize) / 2;
        const logoY = (size - logoSize) / 2;
        const padding = logoSize * 0.15;

        if (imageQrOptions.hideBackgroundDots) {
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          if (typeof ctx.roundRect === 'function') {
            ctx.roundRect(logoX - padding, logoY - padding, logoSize + padding * 2, logoSize + padding * 2, padding * 1.5);
          } else {
            ctx.rect(logoX - padding, logoY - padding, logoSize + padding * 2, logoSize + padding * 2);
          }
          ctx.fill();
        }

        ctx.drawImage(logoImage, logoX, logoY, logoSize, logoSize);
      }

      if (imageQrOptions.text) {
        const text = imageQrOptions.text;
        const textColor = imageQrOptions.textColor || '#000000';
        const fontSize = Math.max(20, Math.round(size * 0.03));

        ctx.font = `bold ${fontSize}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const textWidth = ctx.measureText(text).width + 24;
        const textY = logoImage ? (size / 2 + (size * (imageQrOptions.logoSize || 0.2)) / 2 + 40) : (size - 50);

        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        ctx.fillRect((size - textWidth) / 2, textY - fontSize * 0.8, textWidth, fontSize * 1.6);

        ctx.fillStyle = textColor;
        ctx.fillText(text, size / 2, textY);
      }

      // STEP 6: Frame overlay (drawn last so it never corrupts modules)
      if (imageQrOptions.frame.style !== 'none' && imageQrOptions.frame.width > 0) {
        const framePadding = (imageQrOptions.frame.padding || 0) * (size / 300);
        ctx.strokeStyle = imageQrOptions.frame.color;
        ctx.lineWidth = imageQrOptions.frame.width * (size / 300);

        if (imageQrOptions.frame.style === 'neon') {
          ctx.save();
          ctx.shadowColor = imageQrOptions.frame.color;
          ctx.shadowBlur = 15;
        } else if (imageQrOptions.frame.style === 'glass') {
          ctx.strokeStyle = 'rgba(0,0,0,0.2)';
        } else if (imageQrOptions.frame.style === 'luxury') {
          ctx.save();
          ctx.shadowColor = 'rgba(212, 175, 55, 0.5)';
          ctx.shadowBlur = 10;
        }

        ctx.beginPath();
        const r = imageQrOptions.frame.radius * (size / 300);
        const pad = ctx.lineWidth / 2 + framePadding;
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(pad, pad, size - pad * 2, size - pad * 2, r);
        } else {
          ctx.rect(pad, pad, size - pad * 2, size - pad * 2);
        }
        ctx.stroke();

        if (imageQrOptions.frame.style === 'neon' || imageQrOptions.frame.style === 'luxury') {
          ctx.restore();
        }
      }

      // ─── Scannability Validation ───
      let score = 0;
      let jsqrSuccess = false;

      // Strategy 1: Direct jsQR scan
      try {
        const imgData = ctx.getImageData(0, 0, size, size);
        const code = jsQR(imgData.data, size, size, { inversionAttempts: 'attemptBoth' });
        if (code && code.data) {
          jsqrSuccess = true;
          score = 100;
        }
      } catch (e) {
        // Likely a tainted canvas from a non-CORS image
        console.warn('Direct jsQR scan failed (possibly tainted canvas):', e);
      }

      // Strategy 2: Binarized preprocessing at multiple thresholds
      if (!jsqrSuccess) {
        try {
          const imgData = ctx.getImageData(0, 0, size, size);
          const src = imgData.data;

          for (let threshold = 90; threshold <= 200; threshold += 20) {
            const processed = new Uint8ClampedArray(src.length);
            for (let i = 0; i < src.length; i += 4) {
              const gray = 0.299 * src[i] + 0.587 * src[i + 1] + 0.114 * src[i + 2];
              const val = gray < threshold ? 0 : 255;
              processed[i] = val;
              processed[i + 1] = val;
              processed[i + 2] = val;
              processed[i + 3] = 255;
            }
            const code = jsQR(processed, size, size, { inversionAttempts: 'attemptBoth' });
            if (code && code.data) {
              jsqrSuccess = true;
              // Slightly penalize because preprocessing was required
              score = Math.max(score, 88);
              break;
            }
          }
        } catch (e) {
          console.warn('Preprocessed jsQR scan failed:', e);
        }
      }

      // Strategy 3: Visual contrast fallback + ECC baseline
      if (!jsqrSuccess) {
        const visualScore = computeVisualScore(ctx, size, matrixSize, margin, cellSize);
        // H-level ECC gives a baseline of 30 even if visual is degraded
        score = Math.max(visualScore, 30);
      }

      setScannabilityScore(Math.min(100, Math.round(score)));
    };

    render();
  }, [qrMatrix, imageQrBgUrl, imageQrOptions, setScannabilityScore, computeVisualScore]);

  // Hook download event
  useEffect(() => {
    const handleDownload = (e) => {
      const extension = e.detail.extension;
      if (canvasRef.current) {
        const link = document.createElement('a');
        link.download = `image-qr.${extension}`;
        link.href = canvasRef.current.toDataURL(`image/${extension === 'svg' ? 'png' : extension}`);
        link.click();
      }
    };
    window.addEventListener('download-image-qr', handleDownload);
    return () => window.removeEventListener('download-image-qr', handleDownload);
  }, []);

  return (
    <div className="flex items-center justify-center rounded-xl overflow-hidden" style={{ width: 200, height: 200 }}>
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        className="transition-transform duration-300"
      />
    </div>
  );
}

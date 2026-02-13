import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, Camera, X } from 'lucide-react';

interface ARViewerProps {
  stageId: string;
  stageName: string;
  language: 'ar' | 'en';
  onClose: () => void;
}

export const ARViewer: React.FC<ARViewerProps> = ({ stageId, stageName, language, onClose }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isSupported, setIsSupported] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const isArabic = language === 'ar';

  useEffect(() => {
    // Check for WebXR support
    if (!(navigator as any).xr) {
      setIsSupported(false);
      return;
    }

    // Initialize camera
    const initCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          setIsLoading(false);
        }
      } catch (error) {
        console.error('Camera access error:', error);
        setIsSupported(false);
      }
    };

    initCamera();

    return () => {
      // Stop camera stream
      if (videoRef.current?.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach(track => track.stop());
      }
    };
  }, []);

  useEffect(() => {
    if (!canvasRef.current || isLoading) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size to match window
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Draw AR scene
    const drawARScene = () => {
      // Draw video feed
      if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA) {
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      }

      // Draw AR overlay
      ctx.fillStyle = 'rgba(217, 119, 6, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw stage marker
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      // Golden glow circle
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 100);
      gradient.addColorStop(0, 'rgba(217, 119, 6, 0.6)');
      gradient.addColorStop(1, 'rgba(217, 119, 6, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(centerX - 100, centerY - 100, 200, 200);

      // Draw marker circle
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 50, 0, Math.PI * 2);
      ctx.stroke();

      // Draw inner circle
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(centerX, centerY, 40, 0, Math.PI * 2);
      ctx.stroke();

      // Draw stage name
      ctx.font = 'bold 24px Arial';
      ctx.fillStyle = '#fbbf24';
      ctx.textAlign = 'center';
      ctx.fillText(stageName, centerX, centerY - 70);

      // Draw distance indicator
      ctx.font = '16px Arial';
      ctx.fillStyle = '#e5e7eb';
      ctx.fillText(
        isArabic ? '0 متر' : '0 meters',
        centerX,
        centerY + 70
      );

      // Draw direction arrows
      drawDirectionArrows(ctx, centerX, centerY);

      requestAnimationFrame(drawARScene);
    };

    drawARScene();
  }, [isLoading, stageName, isArabic]);

  const drawDirectionArrows = (ctx: CanvasRenderingContext2D, centerX: number, centerY: number) => {
    const arrowSize = 20;
    const distance = 80;

    // Arrow directions: up, right, down, left
    const directions = [
      { x: centerX, y: centerY - distance, angle: 0 }, // up
      { x: centerX + distance, y: centerY, angle: Math.PI / 2 }, // right
      { x: centerX, y: centerY + distance, angle: Math.PI }, // down
      { x: centerX - distance, y: centerY, angle: -Math.PI / 2 }, // left
    ];

    directions.forEach(dir => {
      ctx.save();
      ctx.translate(dir.x, dir.y);
      ctx.rotate(dir.angle);

      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -arrowSize);
      ctx.lineTo(-arrowSize / 2, arrowSize / 2);
      ctx.lineTo(arrowSize / 2, arrowSize / 2);
      ctx.closePath();
      ctx.stroke();

      ctx.restore();
    });
  };

  if (!isSupported) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-950 flex items-center justify-center">
        <div className="bg-slate-800 border-2 border-amber-600 rounded-xl p-8 max-w-md text-center">
          <AlertCircle className="w-16 h-16 text-amber-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-4">
            {isArabic ? 'AR غير مدعوم' : 'AR Not Supported'}
          </h2>
          <p className="text-gray-400 mb-6">
            {isArabic
              ? 'جهازك لا يدعم تقنية الواقع المعزز. يرجى استخدام جهاز حديث.'
              : 'Your device does not support AR technology. Please use a modern device.'}
          </p>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg transition-colors"
          >
            {isArabic ? 'إغلاق' : 'Close'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black">
      {/* Video element (hidden) */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        style={{ display: 'none' }}
      />

      {/* Canvas for AR rendering */}
      <canvas
        ref={canvasRef}
        className="w-full h-full"
      />

      {/* Loading indicator */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-amber-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-white font-semibold">
              {isArabic ? 'جاري تحميل الكاميرا...' : 'Loading camera...'}
            </p>
          </div>
        </div>
      )}

      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 p-3 bg-slate-800/80 hover:bg-slate-700 rounded-full text-white transition-colors"
      >
        <X size={24} />
      </button>

      {/* Info panel */}
      <div className="absolute bottom-4 left-4 right-4 bg-slate-800/80 backdrop-blur-sm border border-amber-600/30 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2">
          <Camera size={20} className="text-amber-600" />
          <h3 className="text-white font-bold">{stageName}</h3>
        </div>
        <p className="text-gray-300 text-sm">
          {isArabic
            ? 'وجه الكاميرا نحو الموقع التاريخي لرؤية معلومات إضافية'
            : 'Point your camera at the historical site to see more information'}
        </p>
      </div>
    </div>
  );
};

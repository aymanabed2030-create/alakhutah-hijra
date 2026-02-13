import React, { useEffect, useRef } from 'react';
import { stages } from '../fixtures';

interface InteractiveMapProps {
  language: 'ar' | 'en';
  onStageClick?: (stageId: string) => void;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({ language, onStageClick }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isArabic = language === 'ar';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Draw background gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#1e293b');
    gradient.addColorStop(1, '#0f172a');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw decorative elements
    ctx.strokeStyle = 'rgba(217, 119, 6, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(canvas.width / 2, canvas.height / 2, 50 + i * 30, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Draw route line
    ctx.strokeStyle = 'rgba(217, 119, 6, 0.5)';
    ctx.lineWidth = 3;
    ctx.beginPath();

    // Calculate positions for stages
    const stagePositions = stages.map((stage, index) => {
      const angle = (index / stages.length) * Math.PI * 2 - Math.PI / 2;
      const radius = Math.min(canvas.width, canvas.height) / 3;
      const x = canvas.width / 2 + Math.cos(angle) * radius;
      const y = canvas.height / 2 + Math.sin(angle) * radius;
      return { stage, x, y, angle };
    });

    // Draw path
    stagePositions.forEach((pos, index) => {
      if (index === 0) {
        ctx.moveTo(pos.x, pos.y);
      } else {
        ctx.lineTo(pos.x, pos.y);
      }
    });
    ctx.closePath();
    ctx.stroke();

    // Draw stages
    stagePositions.forEach((pos, index) => {
      // Draw circle
      ctx.fillStyle = index === 0 ? '#d97706' : index === stages.length - 1 ? '#10b981' : '#d97706';
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 12, 0, Math.PI * 2);
      ctx.fill();

      // Draw border
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw number
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText((index + 1).toString(), pos.x, pos.y);

      // Draw label
      const stageName = isArabic ? pos.stage.nameAr : pos.stage.nameEn;
      ctx.fillStyle = '#d1d5db';
      ctx.font = '12px Arial';
      ctx.textAlign = 'center';
      const labelY = pos.y + 30;
      ctx.fillText(stageName, pos.x, labelY);
    });

    // Draw start and end markers
    ctx.fillStyle = '#d97706';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(isArabic ? 'البداية' : 'Start', stagePositions[0].x, stagePositions[0].y - 30);

    ctx.fillStyle = '#10b981';
    ctx.fillText(isArabic ? 'النهاية' : 'End', stagePositions[stages.length - 1].x, stagePositions[stages.length - 1].y - 30);
  }, [language]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current || !onStageClick) return;

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Check if click is on any stage
    const stagePositions = stages.map((stage, index) => {
      const angle = (index / stages.length) * Math.PI * 2 - Math.PI / 2;
      const radius = Math.min(canvas.width, canvas.height) / 3;
      const stageX = canvas.width / 2 + Math.cos(angle) * radius;
      const stageY = canvas.height / 2 + Math.sin(angle) * radius;
      return { stage, x: stageX, y: stageY };
    });

    stagePositions.forEach(pos => {
      const distance = Math.sqrt(Math.pow(x - pos.x, 2) + Math.pow(y - pos.y, 2));
      if (distance < 20) {
        onStageClick(pos.stage.id);
      }
    });
  };

  return (
    <div className="w-full h-full">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        className="w-full h-full cursor-pointer"
        style={{ display: 'block' }}
      />
    </div>
  );
};

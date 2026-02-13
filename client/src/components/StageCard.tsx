import React from 'react';
import { MapPin, Calendar, Compass } from 'lucide-react';

interface StageCardProps {
  stageId: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  imageUrl: string;
  dayNumber: number;
  distanceFromPrevious: number;
  language: 'ar' | 'en';
  onClick?: () => void;
  isCompleted?: boolean;
  isCurrent?: boolean;
}

export const StageCard: React.FC<StageCardProps> = ({
  stageId,
  nameAr,
  nameEn,
  descriptionAr,
  descriptionEn,
  imageUrl,
  dayNumber,
  distanceFromPrevious,
  language,
  onClick,
  isCompleted = false,
  isCurrent = false,
}) => {
  const isArabic = language === 'ar';
  const name = isArabic ? nameAr : nameEn;
  const description = isArabic ? descriptionAr : descriptionEn;

  return (
    <div
      onClick={onClick}
      className={`
        group relative overflow-hidden rounded-xl cursor-pointer transition-all duration-300
        ${isCurrent 
          ? 'ring-2 ring-amber-600 shadow-lg shadow-amber-600/20' 
          : 'hover:ring-2 hover:ring-amber-600/50'
        }
      `}
    >
      {/* الصورة الخلفية */}
      <div className="relative h-64 overflow-hidden bg-slate-800">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* التدرج الداكن */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent"></div>

        {/* شارة الحالة */}
        {isCompleted && (
          <div className="absolute top-4 right-4 bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-bold">
            {isArabic ? '✓ مكتملة' : '✓ Completed'}
          </div>
        )}
        {isCurrent && (
          <div className="absolute top-4 right-4 bg-amber-600 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">
            {isArabic ? '● المحطة الحالية' : '● Current'}
          </div>
        )}
      </div>

      {/* المحتوى */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 pointer-events-none">
        {/* العنوان */}
        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
          {name}
        </h3>

        {/* الوصف المختصر */}
        <p className="text-gray-300 text-sm line-clamp-2 mb-4">
          {description}
        </p>

        {/* المعلومات */}
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="flex items-center gap-2 text-amber-400">
            <Calendar size={14} />
            <span>{isArabic ? `اليوم ${dayNumber}` : `Day ${dayNumber}`}</span>
          </div>
          {distanceFromPrevious > 0 && (
            <div className="flex items-center gap-2 text-amber-400">
              <Compass size={14} />
              <span>{distanceFromPrevious} km</span>
            </div>
          )}
          <div className="flex items-center gap-2 text-amber-400">
            <MapPin size={14} />
            <span>{isArabic ? 'محطة' : 'Stop'}</span>
          </div>
        </div>
      </div>

      {/* التأثير المتوهج */}
      {isCurrent && (
        <div className="absolute inset-0 bg-gradient-to-r from-amber-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      )}
    </div>
  );
};

import React from 'react';

interface ProgressBarProps {
  currentStage: number;
  totalStages: number;
  language: 'ar' | 'en';
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ currentStage, totalStages, language }) => {
  const isArabic = language === 'ar';
  const progress = (currentStage / totalStages) * 100;

  const stageLabels = isArabic ? [
    'غار ثور',
    'عسفان',
    'أم معبد',
    'سراقة',
    'وادي لقف',
    'وادي القاحة',
    'الجثجاثة',
    'مسجد قباء'
  ] : [
    'Thawr',
    'Asfan',
    'Umm Maabad',
    'Suraqah',
    'Wadi Laqaf',
    'Wadi Qaha',
    'Jathajatha',
    'Quba'
  ];

  return (
    <div className="w-full bg-slate-800/50 backdrop-blur-sm border-b border-amber-600/20 py-6">
      <div className="container mx-auto px-4">
        {/* شريط التقدم الرئيسي */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-amber-600">
              {isArabic ? 'تقدم الرحلة' : 'Journey Progress'}
            </span>
            <span className="text-sm text-gray-400">
              {currentStage} / {totalStages}
            </span>
          </div>
          <div className="relative h-2 bg-slate-700 rounded-full overflow-hidden">
            <div 
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-amber-600 to-amber-500 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* المحطات */}
        <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
          {stageLabels.map((label, index) => {
            const stageNumber = index + 1;
            const isCompleted = stageNumber < currentStage;
            const isCurrent = stageNumber === currentStage;
            const isUpcoming = stageNumber > currentStage;

            return (
              <div key={index} className="flex flex-col items-center gap-2">
                <div
                  className={`
                    w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300
                    ${isCurrent 
                      ? 'bg-gradient-to-br from-amber-600 to-amber-700 text-white ring-2 ring-amber-400 scale-110' 
                      : isCompleted 
                      ? 'bg-emerald-600 text-white' 
                      : 'bg-slate-700 text-gray-400'
                    }
                  `}
                >
                  {isCompleted ? '✓' : stageNumber}
                </div>
                <span className="text-xs text-gray-400 text-center hidden sm:block truncate w-full">
                  {label}
                </span>
              </div>
            );
          })}
        </div>

        {/* معلومات إضافية */}
        <div className="mt-6 grid grid-cols-3 gap-4 text-center">
          <div className="bg-slate-700/30 rounded-lg p-3 border border-slate-600/50">
            <p className="text-xs text-gray-400 mb-1">
              {isArabic ? 'المسافة المتبقية' : 'Remaining Distance'}
            </p>
            <p className="text-lg font-bold text-amber-600">
              {Math.round((totalStages - currentStage) * (470 / totalStages))} km
            </p>
          </div>
          <div className="bg-slate-700/30 rounded-lg p-3 border border-slate-600/50">
            <p className="text-xs text-gray-400 mb-1">
              {isArabic ? 'الأيام المتبقية' : 'Remaining Days'}
            </p>
            <p className="text-lg font-bold text-amber-600">
              {totalStages - currentStage + 1}
            </p>
          </div>
          <div className="bg-slate-700/30 rounded-lg p-3 border border-slate-600/50">
            <p className="text-xs text-gray-400 mb-1">
              {isArabic ? 'النسبة المئوية' : 'Completion'}
            </p>
            <p className="text-lg font-bold text-amber-600">
              {Math.round(progress)}%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

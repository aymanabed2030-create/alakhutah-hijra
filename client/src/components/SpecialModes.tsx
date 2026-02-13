import React, { useState } from 'react';
import { X } from 'lucide-react';

interface SpecialModesProps {
  language: 'ar' | 'en';
  onModeSelect: (mode: 'night' | 'kids' | 'advanced' | null) => void;
}

export const SpecialModes: React.FC<SpecialModesProps> = ({ language, onModeSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const isArabic = language === 'ar';

  const modes = isArabic ? [
    {
      id: 'night',
      name: 'وضع الليل',
      description: 'تجربة ليلية مع إضاءة قمرية وسماء مرصعة بالنجوم',
      icon: '🌙',
    },
    {
      id: 'kids',
      name: 'وضع الأطفال',
      description: 'شرح مبسط وأسئلة تفاعلية سهلة مع نقاط مكافآت',
      icon: '👶',
    },
    {
      id: 'advanced',
      name: 'الوضع المتقدم',
      description: 'شرح تاريخي عميق مع تحليل سياسي واجتماعي',
      icon: '📖',
    },
  ] : [
    {
      id: 'night',
      name: 'Night Mode',
      description: 'Nighttime experience with moonlight and starry sky',
      icon: '🌙',
    },
    {
      id: 'kids',
      name: 'Kids Mode',
      description: 'Simplified explanations and easy interactive questions with rewards',
      icon: '👶',
    },
    {
      id: 'advanced',
      name: 'Advanced Mode',
      description: 'Deep historical analysis with political and social context',
      icon: '📖',
    },
  ];

  const handleModeSelect = (modeId: string) => {
    onModeSelect(modeId as 'night' | 'kids' | 'advanced');
    setIsOpen(false);
  };

  return (
    <>
      {/* زر الأوضاع الخاصة */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-24 right-8 z-40 px-4 py-2 bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-800 hover:to-slate-900 border border-amber-600/30 rounded-lg text-white font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-amber-600/20"
        title={isArabic ? 'الأوضاع الخاصة' : 'Special Modes'}
      >
        ⚙️ {isArabic ? 'الأوضاع' : 'Modes'}
      </button>

      {/* قائمة الأوضاع */}
      {isOpen && (
        <div className="fixed bottom-40 right-8 z-40 w-80 bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-600/30 rounded-2xl shadow-2xl shadow-amber-600/20 overflow-hidden">
          {/* الرأس */}
          <div className="bg-gradient-to-r from-amber-600 to-amber-700 p-4 flex items-center justify-between">
            <h3 className="font-bold text-white">
              {isArabic ? 'الأوضاع الخاصة' : 'Special Modes'}
            </h3>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-white/20 rounded transition-colors"
            >
              <X size={20} className="text-white" />
            </button>
          </div>

          {/* قائمة الأوضاع */}
          <div className="p-4 space-y-3">
            {modes.map((mode) => (
              <button
                key={mode.id}
                onClick={() => handleModeSelect(mode.id)}
                className="w-full text-left p-4 bg-slate-700/50 hover:bg-slate-600/50 border border-slate-600 hover:border-amber-600/50 rounded-lg transition-all duration-300 group"
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{mode.icon}</span>
                  <div className="flex-1">
                    <h4 className="font-bold text-white group-hover:text-amber-400 transition-colors">
                      {mode.name}
                    </h4>
                    <p className="text-sm text-gray-400 mt-1">
                      {mode.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* زر الإغلاق */}
          <div className="border-t border-slate-700 p-4">
            <button
              onClick={() => {
                onModeSelect(null);
                setIsOpen(false);
              }}
              className="w-full px-4 py-2 bg-slate-700 hover:bg-slate-600 text-gray-300 hover:text-white font-semibold rounded-lg transition-colors"
            >
              {isArabic ? 'الوضع العادي' : 'Normal Mode'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

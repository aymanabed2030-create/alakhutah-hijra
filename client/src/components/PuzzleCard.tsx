import React, { useState } from 'react';
import { Lightbulb, CheckCircle, AlertCircle } from 'lucide-react';

interface PuzzleCardProps {
  questionAr: string;
  questionEn: string;
  answerAr: string;
  answerEn: string;
  hintAr: string;
  hintEn: string;
  language: 'ar' | 'en';
  onCorrectAnswer?: () => void;
}

export const PuzzleCard: React.FC<PuzzleCardProps> = ({
  questionAr,
  questionEn,
  answerAr,
  answerEn,
  hintAr,
  hintEn,
  language,
  onCorrectAnswer,
}) => {
  const [userAnswer, setUserAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [attempts, setAttempts] = useState(0);

  const isArabic = language === 'ar';
  const question = isArabic ? questionAr : questionEn;
  const correctAnswer = isArabic ? answerAr : answerEn;
  const hint = isArabic ? hintAr : hintEn;

  const handleSubmit = () => {
    setAttempts(attempts + 1);
    const normalizedInput = userAnswer.trim().toLowerCase();
    const normalizedAnswer = correctAnswer.trim().toLowerCase();
    
    if (normalizedInput === normalizedAnswer) {
      setIsCorrect(true);
      onCorrectAnswer?.();
    } else {
      setIsCorrect(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isCorrect) {
      handleSubmit();
    }
  };

  return (
    <div className="relative">
      {/* البطاقة الذهبية المتوهجة */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-600/20 to-amber-700/10 rounded-2xl blur-xl opacity-50"></div>

      <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-amber-600/30 rounded-2xl p-8 backdrop-blur-sm">
        {/* رأس البطاقة */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-700 rounded-full flex items-center justify-center">
            <Lightbulb size={24} className="text-white" />
          </div>
          <h3 className="text-xl font-bold text-amber-600">
            {isArabic ? 'لغز المحطة' : 'Stage Puzzle'}
          </h3>
        </div>

        {/* السؤال */}
        <div className="mb-6">
          <p className="text-lg font-semibold text-white mb-2">
            {question}
          </p>
          <div className="h-1 w-16 bg-gradient-to-r from-amber-600 to-transparent rounded-full"></div>
        </div>

        {/* حالة النجاح */}
        {isCorrect === true && (
          <div className="mb-6 p-4 bg-emerald-600/20 border border-emerald-600/50 rounded-lg flex items-center gap-3">
            <CheckCircle size={24} className="text-emerald-400" />
            <div>
              <p className="font-bold text-emerald-400">
                {isArabic ? '✓ إجابة صحيحة!' : '✓ Correct Answer!'}
              </p>
              <p className="text-sm text-emerald-300">
                {isArabic 
                  ? `الإجابة: ${correctAnswer}` 
                  : `Answer: ${correctAnswer}`
                }
              </p>
            </div>
          </div>
        )}

        {/* حالة الخطأ */}
        {isCorrect === false && (
          <div className="mb-6 p-4 bg-red-600/20 border border-red-600/50 rounded-lg flex items-center gap-3">
            <AlertCircle size={24} className="text-red-400" />
            <div>
              <p className="font-bold text-red-400">
                {isArabic ? '✗ إجابة غير صحيحة' : '✗ Incorrect Answer'}
              </p>
              <p className="text-sm text-red-300">
                {isArabic 
                  ? `حاولت ${attempts} مرة` 
                  : `Attempts: ${attempts}`
                }
              </p>
            </div>
          </div>
        )}

        {/* حقل الإدخال */}
        {isCorrect !== true && isCorrect !== false && (
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                {isArabic ? 'إجابتك:' : 'Your Answer:'}
              </label>
              <input
                type="text"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={isArabic ? 'اكتب إجابتك هنا...' : 'Type your answer...'}
                className="w-full px-4 py-3 bg-slate-700/50 border border-amber-600/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20 transition-all"
                disabled={isCorrect === true}
              />
            </div>

            {/* التلميح */}
            <button
              onClick={() => setShowHint(!showHint)}
              className="text-sm text-amber-500 hover:text-amber-400 transition-colors flex items-center gap-2"
            >
              <Lightbulb size={16} />
              {isArabic ? 'اطلب تلميحاً' : 'Get a Hint'}
            </button>

            {showHint && (
              <div className="p-3 bg-amber-600/10 border border-amber-600/30 rounded-lg">
                <p className="text-sm text-amber-300">
                  <span className="font-semibold">{isArabic ? 'تلميح:' : 'Hint:'} </span>
                  {hint}
                </p>
              </div>
            )}
          </div>
        )}

        {/* الأزرار */}
        <div className="flex gap-3">
          {isCorrect === false && (
            <button
              onClick={handleSubmit}
              disabled={!userAnswer.trim()}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-amber-600/50"
            >
              {isArabic ? 'تحقق من الإجابة' : 'Check Answer'}
            </button>
          )}
          {isCorrect === true && (
            <button
              className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-bold rounded-lg transition-all duration-300 cursor-default"
            >
              {isArabic ? '✓ تم الانتقال للمحطة التالية' : '✓ Moving to Next Stage'}
            </button>
          )}
        </div>

        {/* معلومات إضافية */}
        <div className="mt-4 text-xs text-gray-400 text-center">
          {isArabic 
            ? 'الإجابة حساسة لحالة الأحرف وقد تحتوي على مسافات' 
            : 'Answers are case-insensitive'
          }
        </div>
      </div>
    </div>
  );
};

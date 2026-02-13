import React, { useState } from 'react';
import { Link, useRoute } from 'wouter';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { PuzzleCard } from '../components/PuzzleCard';
import { stages, puzzles } from '../fixtures';
import { ChevronRight, ChevronLeft, Share2, Download } from 'lucide-react';

interface StageDetailProps {
  language: 'ar' | 'en';
  onLanguageChange: (lang: 'ar' | 'en') => void;
}

export default function StageDetail({ language = 'ar', onLanguageChange = () => {} }: StageDetailProps) {
  const [, params] = useRoute('/stage/:id');
  const stageId = params?.id as string;
  
  const stage = stages.find(s => s.id === stageId);
  const puzzle = puzzles.find(p => p.stageId === stageId);
  const currentIndex = stages.findIndex(s => s.id === stageId);
  const previousStage = currentIndex > 0 ? stages[currentIndex - 1] : null;
  const nextStage = currentIndex < stages.length - 1 ? stages[currentIndex + 1] : null;

  const [puzzleSolved, setPuzzleSolved] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);

  const isArabic = language === 'ar';
  const dir = isArabic ? 'rtl' : 'ltr';

  if (!stage || !puzzle) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            {isArabic ? 'المحطة غير موجودة' : 'Stage Not Found'}
          </h1>
          <Link href="/">
            <a className="text-amber-600 hover:text-amber-500">
              {isArabic ? 'العودة للرئيسية' : 'Back to Home'}
            </a>
          </Link>
        </div>
      </div>
    );
  }

  const stageName = isArabic ? stage.nameAr : stage.nameEn;
  const stageDescription = isArabic ? stage.descriptionAr : stage.descriptionEn;
  const spiritualReflection = isArabic ? stage.spiritualReflectionAr : stage.spiritualReflectionEn;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900" dir={dir}>
      <Header language={language} onLanguageChange={onLanguageChange} />

      {/* الصورة الرئيسية */}
      <section className="relative h-96 md:h-screen/2 overflow-hidden">
        <img
          src={stage.imageUrl}
          alt={stageName}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent"></div>
        
        {/* شارة المحطة */}
        <div className="absolute top-8 right-8 bg-amber-600/90 text-white px-6 py-3 rounded-full font-bold text-lg">
          {isArabic ? `المحطة ${stage.order}` : `Stage ${stage.order}`}
        </div>

        {/* العنوان على الصورة */}
        <div className="absolute bottom-8 left-8 right-8">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            {stageName}
          </h1>
          <p className="text-xl text-amber-300">
            {isArabic ? `اليوم ${stage.dayNumber}` : `Day ${stage.dayNumber}`}
          </p>
        </div>
      </section>

      {/* المحتوى الرئيسي */}
      <section className="py-16 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* العمود الرئيسي */}
            <div className="lg:col-span-2 space-y-12">
              {/* النبذة التاريخية */}
              <div className="bg-slate-800/50 border border-amber-600/20 rounded-xl p-8">
                <h2 className="text-3xl font-bold text-amber-600 mb-6">
                  {isArabic ? 'النبذة التاريخية' : 'Historical Overview'}
                </h2>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {stageDescription}
                </p>
              </div>

              {/* التأملات الروحية */}
              <div className="bg-gradient-to-br from-emerald-900/20 to-emerald-800/10 border border-emerald-600/30 rounded-xl p-8">
                <h2 className="text-3xl font-bold text-emerald-400 mb-6">
                  {isArabic ? 'تأملات روحية' : 'Spiritual Reflections'}
                </h2>
                <p className="text-gray-300 text-lg leading-relaxed italic">
                  "{spiritualReflection}"
                </p>
              </div>

              {/* اللغز التفاعلي */}
              <div>
                <h2 className="text-3xl font-bold text-amber-600 mb-6">
                  {isArabic ? 'حل اللغز للمتابعة' : 'Solve the Puzzle to Continue'}
                </h2>
                <PuzzleCard
                  questionAr={puzzle.questionAr}
                  questionEn={puzzle.questionEn}
                  answerAr={puzzle.answerAr}
                  answerEn={puzzle.answerEn}
                  hintAr={puzzle.hintAr}
                  hintEn={puzzle.hintEn}
                  language={language}
                  onCorrectAnswer={() => setPuzzleSolved(true)}
                />
              </div>

              {/* معلومات إضافية */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="bg-slate-800/50 border border-amber-600/20 rounded-lg p-4">
                  <p className="text-sm text-gray-400 mb-2">
                    {isArabic ? 'المسافة من المحطة السابقة' : 'Distance from Previous'}
                  </p>
                  <p className="text-2xl font-bold text-amber-600">
                    {stage.distanceFromPrevious} km
                  </p>
                </div>
                <div className="bg-slate-800/50 border border-amber-600/20 rounded-lg p-4">
                  <p className="text-sm text-gray-400 mb-2">
                    {isArabic ? 'يوم الرحلة' : 'Journey Day'}
                  </p>
                  <p className="text-2xl font-bold text-amber-600">
                    {stage.dayNumber}/8
                  </p>
                </div>
                <div className="bg-slate-800/50 border border-amber-600/20 rounded-lg p-4">
                  <p className="text-sm text-gray-400 mb-2">
                    {isArabic ? 'الترتيب' : 'Order'}
                  </p>
                  <p className="text-2xl font-bold text-amber-600">
                    {stage.order}/8
                  </p>
                </div>
              </div>
            </div>

            {/* الشريط الجانبي */}
            <div className="space-y-6">
              {/* معلومات المحطة */}
              <div className="sticky top-24 space-y-6">
                {/* الملاحة */}
                <div className="bg-slate-800/50 border border-amber-600/20 rounded-xl p-6 space-y-4">
                  <h3 className="text-lg font-bold text-amber-600">
                    {isArabic ? 'الملاحة' : 'Navigation'}
                  </h3>
                  
                  {previousStage && (
                    <Link href={`/stage/${previousStage.id}`}>
                      <a className="flex items-center gap-3 p-3 bg-slate-700/50 hover:bg-slate-600 rounded-lg transition-colors group">
                        <ChevronLeft size={20} className="text-amber-600 group-hover:translate-x-1 transition-transform" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-gray-400">
                            {isArabic ? 'المحطة السابقة' : 'Previous Stage'}
                          </p>
                          <p className="text-sm font-semibold text-white truncate">
                            {isArabic ? previousStage.nameAr : previousStage.nameEn}
                          </p>
                        </div>
                      </a>
                    </Link>
                  )}

                  {nextStage && puzzleSolved && (
                    <Link href={`/stage/${nextStage.id}`}>
                      <a className="flex items-center gap-3 p-3 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 rounded-lg transition-colors group">
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-amber-100">
                            {isArabic ? 'المحطة التالية' : 'Next Stage'}
                          </p>
                          <p className="text-sm font-semibold text-white truncate">
                            {isArabic ? nextStage.nameAr : nextStage.nameEn}
                          </p>
                        </div>
                        <ChevronRight size={20} className="text-white group-hover:-translate-x-1 transition-transform" />
                      </a>
                    </Link>
                  )}

                  {!nextStage && puzzleSolved && (
                    <button
                      onClick={() => setShowCertificate(true)}
                      className="w-full p-3 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 rounded-lg transition-colors text-white font-semibold"
                    >
                      {isArabic ? '🎉 اكمل الرحلة' : '🎉 Complete Journey'}
                    </button>
                  )}
                </div>

                {/* الأزرار الإضافية */}
                <div className="bg-slate-800/50 border border-amber-600/20 rounded-xl p-6 space-y-3">
                  <button className="w-full flex items-center justify-center gap-2 p-3 bg-slate-700/50 hover:bg-slate-600 rounded-lg transition-colors text-gray-300 hover:text-amber-600">
                    <Share2 size={18} />
                    {isArabic ? 'شارك' : 'Share'}
                  </button>
                  <button className="w-full flex items-center justify-center gap-2 p-3 bg-slate-700/50 hover:bg-slate-600 rounded-lg transition-colors text-gray-300 hover:text-amber-600">
                    <Download size={18} />
                    {isArabic ? 'حمل المحتوى' : 'Download'}
                  </button>
                </div>

                {/* حالة اللغز */}
                <div className={`rounded-xl p-6 border ${puzzleSolved ? 'bg-emerald-900/20 border-emerald-600/30' : 'bg-amber-900/20 border-amber-600/30'}`}>
                  <p className={`text-sm font-semibold ${puzzleSolved ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {puzzleSolved 
                      ? isArabic ? '✓ تم حل اللغز' : '✓ Puzzle Solved'
                      : isArabic ? '⏳ حل اللغز للمتابعة' : '⏳ Solve to Continue'
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* شهادة الإكمال */}
      {showCertificate && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gradient-to-br from-amber-900 to-amber-950 border-2 border-amber-600 rounded-2xl p-12 max-w-2xl w-full text-center">
            <div className="text-6xl mb-6">🎉</div>
            <h2 className="text-4xl font-bold text-amber-400 mb-4">
              {isArabic ? 'مبروك!' : 'Congratulations!'}
            </h2>
            <p className="text-xl text-amber-100 mb-8">
              {isArabic 
                ? 'لقد أكملت مسار الهجرة النبوية بنجاح' 
                : 'You have successfully completed the Hijra journey'
              }
            </p>
            <div className="bg-slate-900/50 rounded-xl p-6 mb-8">
              <p className="text-gray-300 mb-2">
                {isArabic ? 'شهادة رقمية' : 'Digital Certificate'}
              </p>
              <p className="text-2xl font-bold text-amber-400">
                {isArabic ? 'على خطاه' : 'Ala Khutah'}
              </p>
            </div>
            <button
              onClick={() => setShowCertificate(false)}
              className="px-8 py-3 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold rounded-lg transition-all"
            >
              {isArabic ? 'إغلاق' : 'Close'}
            </button>
          </div>
        </div>
      )}

      <Footer language={language} />
    </div>
  );
}

import React, { useState } from 'react';
import { Link } from 'wouter';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ProgressBar } from '../components/ProgressBar';
import { StageCard } from '../components/StageCard';
import { stages } from '../fixtures';
import { MapPin } from 'lucide-react';

interface JourneyProps {
  language: 'ar' | 'en';
  onLanguageChange: (lang: 'ar' | 'en') => void;
}

export default function Journey({ language = 'ar', onLanguageChange = () => {} }: JourneyProps) {
  const isArabic = language === 'ar';
  const dir = isArabic ? 'rtl' : 'ltr';
  const [currentStage, setCurrentStage] = useState(1);

  const content = isArabic ? {
    title: 'المسار التفاعلي',
    subtitle: 'اتبع خطوات الهجرة النبوية',
    description: 'رحلة تفاعلية عبر 8 محطات تاريخية مع ألغاز وتأملات روحية',
    timeline: 'الخط الزمني',
    stages: 'المحطات',
    startJourney: 'ابدأ من المحطة الأولى',
  } : {
    title: 'Interactive Journey',
    subtitle: 'Follow the Steps of the Hijra',
    description: 'An interactive journey through 8 historical stations with puzzles and spiritual reflections',
    timeline: 'Timeline',
    stages: 'Stages',
    startJourney: 'Start from First Stage',
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900" dir={dir}>
      <Header language={language} onLanguageChange={onLanguageChange} />
      <ProgressBar currentStage={currentStage} totalStages={8} language={language} />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            {content.title}
          </h1>
          <p className="text-2xl text-amber-600 font-semibold mb-4">
            {content.subtitle}
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            {content.description}
          </p>
        </div>
      </section>

      {/* الخط الزمني التفاعلي */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-white mb-16 text-center">
            {content.timeline}
          </h2>

          {/* الخط الزمني */}
          <div className="relative">
            {/* الخط الرئيسي */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-amber-600 to-amber-700"></div>

            {/* المحطات */}
            <div className="space-y-12">
              {stages.map((stage, index) => (
                <div key={stage.id} className="relative">
                  {/* النقطة */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-1/2">
                    <div className={`w-6 h-6 rounded-full border-4 ${index + 1 <= currentStage ? 'bg-amber-600 border-amber-400' : 'bg-slate-800 border-amber-600'}`}></div>
                  </div>

                  {/* المحتوى */}
                  <div className={`grid grid-cols-2 gap-8 ${index % 2 === 0 ? 'md:grid-cols-[1fr_1fr]' : 'md:grid-cols-[1fr_1fr]'}`}>
                    {/* الجانب الأيسر */}
                    <div className={index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:hidden'}>
                      <div className="bg-slate-800/50 border border-amber-600/20 rounded-lg p-6">
                        <p className="text-sm text-amber-600 font-semibold mb-2">
                          {isArabic ? `اليوم ${stage.dayNumber}` : `Day ${stage.dayNumber}`}
                        </p>
                        <h3 className="text-xl font-bold text-white mb-2">
                          {isArabic ? stage.nameAr : stage.nameEn}
                        </h3>
                        <p className="text-gray-400 text-sm mb-4">
                          {isArabic ? stage.descriptionAr : stage.descriptionEn}
                        </p>
                        <Link href={`/stage/${stage.id}`}>
                          <a className="inline-block text-amber-600 hover:text-amber-500 font-semibold">
                            {isArabic ? 'اعرف المزيد →' : 'Learn More →'}
                          </a>
                        </Link>
                      </div>
                    </div>

                    {/* الجانب الأيمن */}
                    <div className={index % 2 === 1 ? 'md:text-left md:pl-12' : 'md:hidden'}>
                      <div className="bg-slate-800/50 border border-amber-600/20 rounded-lg p-6">
                        <p className="text-sm text-amber-600 font-semibold mb-2">
                          {isArabic ? `اليوم ${stage.dayNumber}` : `Day ${stage.dayNumber}`}
                        </p>
                        <h3 className="text-xl font-bold text-white mb-2">
                          {isArabic ? stage.nameAr : stage.nameEn}
                        </h3>
                        <p className="text-gray-400 text-sm mb-4">
                          {isArabic ? stage.descriptionAr : stage.descriptionEn}
                        </p>
                        <Link href={`/stage/${stage.id}`}>
                          <a className="inline-block text-amber-600 hover:text-amber-500 font-semibold">
                            {isArabic ? 'اعرف المزيد →' : 'Learn More →'}
                          </a>
                        </Link>
                      </div>
                    </div>

                    {/* الجوال */}
                    <div className="md:hidden col-span-2">
                      <div className="bg-slate-800/50 border border-amber-600/20 rounded-lg p-6">
                        <p className="text-sm text-amber-600 font-semibold mb-2">
                          {isArabic ? `اليوم ${stage.dayNumber}` : `Day ${stage.dayNumber}`}
                        </p>
                        <h3 className="text-xl font-bold text-white mb-2">
                          {isArabic ? stage.nameAr : stage.nameEn}
                        </h3>
                        <p className="text-gray-400 text-sm mb-4">
                          {isArabic ? stage.descriptionAr : stage.descriptionEn}
                        </p>
                        <Link href={`/stage/${stage.id}`}>
                          <a className="inline-block text-amber-600 hover:text-amber-500 font-semibold">
                            {isArabic ? 'اعرف المزيد →' : 'Learn More →'}
                          </a>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* عرض المحطات بالبطاقات */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-white mb-16 text-center">
            {content.stages}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stages.map((stage, index) => (
              <Link key={stage.id} href={`/stage/${stage.id}`}>
                <a>
                  <StageCard
                    stageId={stage.id}
                    nameAr={stage.nameAr}
                    nameEn={stage.nameEn}
                    descriptionAr={stage.descriptionAr}
                    descriptionEn={stage.descriptionEn}
                    imageUrl={stage.imageUrl}
                    dayNumber={stage.dayNumber}
                    distanceFromPrevious={stage.distanceFromPrevious}
                    language={language}
                    isCurrent={index + 1 === currentStage}
                    isCompleted={index + 1 < currentStage}
                  />
                </a>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* معلومات الرحلة */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-amber-900/20 to-amber-800/10 border border-amber-600/30 rounded-xl p-8 text-center">
              <div className="text-4xl font-bold text-amber-600 mb-2">470</div>
              <p className="text-gray-400">{isArabic ? 'كيلومتر' : 'Kilometers'}</p>
              <p className="text-sm text-gray-500 mt-2">
                {isArabic ? 'المسافة الكلية للرحلة' : 'Total journey distance'}
              </p>
            </div>

            <div className="bg-gradient-to-br from-emerald-900/20 to-emerald-800/10 border border-emerald-600/30 rounded-xl p-8 text-center">
              <div className="text-4xl font-bold text-emerald-600 mb-2">8</div>
              <p className="text-gray-400">{isArabic ? 'أيام' : 'Days'}</p>
              <p className="text-sm text-gray-500 mt-2">
                {isArabic ? 'مدة الرحلة' : 'Journey duration'}
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-900/20 to-blue-800/10 border border-blue-600/30 rounded-xl p-8 text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">41</div>
              <p className="text-gray-400">{isArabic ? 'معلم' : 'Landmarks'}</p>
              <p className="text-sm text-gray-500 mt-2">
                {isArabic ? 'معالم تاريخية' : 'Historical sites'}
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-900/20 to-purple-800/10 border border-purple-600/30 rounded-xl p-8 text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">7</div>
              <p className="text-gray-400">{isArabic ? 'محطات' : 'Stops'}</p>
              <p className="text-sm text-gray-500 mt-2">
                {isArabic ? 'محطات المبيت' : 'Overnight stops'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer language={language} />
    </div>
  );
}

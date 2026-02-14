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
      <section className="py-16 md:py-20 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            {content.title}
          </h1>
          <p className="text-xl md:text-2xl text-amber-600 font-semibold mb-4">
            {content.subtitle}
          </p>
          <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto">
            {content.description}
          </p>
        </div>
      </section>

      {/* الخط الزمني التفاعلي */}
      <section className="py-16 md:py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 md:mb-16 text-center">
            {content.timeline}
          </h2>

          {/* الخط الزمني - عمودي على الجوال، أفقي على الديسكتوب */}
          <div className="relative">
            {/* الخط الرئيسي - مخفي على الجوال */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-amber-600 to-amber-700"></div>

            {/* المحطات */}
            <div className="space-y-6 md:space-y-12">
              {stages.map((stage, index) => (
                <div key={stage.id} className="relative">
                  {/* النقطة - مخفية على الجوال */}
                  <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-1/2">
                    <div className={`w-6 h-6 rounded-full border-4 transition-all duration-300 ${index + 1 <= currentStage ? 'bg-amber-600 border-amber-400 shadow-lg shadow-amber-600/50' : 'bg-slate-800 border-amber-600'}`}></div>
                  </div>

                  {/* المحتوى - عمودي على الجوال */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                    {/* الجانب الأيسر - ديسكتوب فقط */}
                    <div className={`hidden md:block ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:hidden'}`}>
                      <div className="bg-slate-800/50 backdrop-blur-sm border border-amber-600/20 hover:border-amber-600/50 rounded-lg p-4 md:p-6 transition-all duration-300 hover:shadow-lg hover:shadow-amber-600/20">
                        <p className="text-xs md:text-sm text-amber-600 font-semibold mb-2">
                          {isArabic ? `اليوم ${stage.dayNumber}` : `Day ${stage.dayNumber}`}
                        </p>
                        <h3 className="text-lg md:text-xl font-bold text-white mb-2">
                          {isArabic ? stage.nameAr : stage.nameEn}
                        </h3>
                        <p className="text-gray-400 text-xs md:text-sm mb-4 line-clamp-3">
                          {isArabic ? stage.descriptionAr : stage.descriptionEn}
                        </p>
                        <Link href={`/stage/${stage.id}`}>
                          <a className="inline-block text-amber-600 hover:text-amber-500 font-semibold text-sm transition-colors">
                            {isArabic ? 'اعرف المزيد →' : 'Learn More →'}
                          </a>
                        </Link>
                      </div>
                    </div>

                    {/* الجانب الأيمن - ديسكتوب فقط */}
                    <div className={`hidden md:block ${index % 2 === 1 ? 'md:text-left md:pl-12' : 'md:hidden'}`}>
                      <div className="bg-slate-800/50 backdrop-blur-sm border border-amber-600/20 hover:border-amber-600/50 rounded-lg p-4 md:p-6 transition-all duration-300 hover:shadow-lg hover:shadow-amber-600/20">
                        <p className="text-xs md:text-sm text-amber-600 font-semibold mb-2">
                          {isArabic ? `اليوم ${stage.dayNumber}` : `Day ${stage.dayNumber}`}
                        </p>
                        <h3 className="text-lg md:text-xl font-bold text-white mb-2">
                          {isArabic ? stage.nameAr : stage.nameEn}
                        </h3>
                        <p className="text-gray-400 text-xs md:text-sm mb-4 line-clamp-3">
                          {isArabic ? stage.descriptionAr : stage.descriptionEn}
                        </p>
                        <Link href={`/stage/${stage.id}`}>
                          <a className="inline-block text-amber-600 hover:text-amber-500 font-semibold text-sm transition-colors">
                            {isArabic ? 'اعرف المزيد →' : 'Learn More →'}
                          </a>
                        </Link>
                      </div>
                    </div>

                    {/* الجوال - عمودي */}
                    <div className="md:hidden col-span-1">
                      <div className="bg-slate-800/50 backdrop-blur-sm border border-amber-600/20 hover:border-amber-600/50 rounded-lg p-4 transition-all duration-300 hover:shadow-lg hover:shadow-amber-600/20">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-4 h-4 rounded-full bg-amber-600 border-2 border-amber-400 flex-shrink-0"></div>
                          <p className="text-xs text-amber-600 font-semibold">
                            {isArabic ? `اليوم ${stage.dayNumber}` : `Day ${stage.dayNumber}`}
                          </p>
                        </div>
                        <h3 className="text-base font-bold text-white mb-2">
                          {isArabic ? stage.nameAr : stage.nameEn}
                        </h3>
                        <p className="text-gray-400 text-xs mb-3 line-clamp-2">
                          {isArabic ? stage.descriptionAr : stage.descriptionEn}
                        </p>
                        <Link href={`/stage/${stage.id}`}>
                          <a className="inline-block text-amber-600 hover:text-amber-500 font-semibold text-xs transition-colors">
                            {isArabic ? 'المزيد →' : 'More →'}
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
      <section className="py-16 md:py-20 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 md:mb-16 text-center">
            {content.stages}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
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
      <section className="py-16 md:py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
            <div className="bg-gradient-to-br from-amber-900/20 to-amber-800/10 border border-amber-600/30 rounded-lg md:rounded-xl p-4 md:p-8 text-center hover:border-amber-600/50 transition-colors">
              <div className="text-2xl md:text-4xl font-bold text-amber-600 mb-1 md:mb-2">470</div>
              <p className="text-xs md:text-sm text-gray-400">{isArabic ? 'كيلومتر' : 'Kilometers'}</p>
              <p className="text-xs text-gray-500 mt-1 md:mt-2">
                {isArabic ? 'المسافة الكلية' : 'Total distance'}
              </p>
            </div>

            <div className="bg-gradient-to-br from-emerald-900/20 to-emerald-800/10 border border-emerald-600/30 rounded-lg md:rounded-xl p-4 md:p-8 text-center hover:border-emerald-600/50 transition-colors">
              <div className="text-2xl md:text-4xl font-bold text-emerald-600 mb-1 md:mb-2">8</div>
              <p className="text-xs md:text-sm text-gray-400">{isArabic ? 'أيام' : 'Days'}</p>
              <p className="text-xs text-gray-500 mt-1 md:mt-2">
                {isArabic ? 'مدة الرحلة' : 'Duration'}
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-900/20 to-blue-800/10 border border-blue-600/30 rounded-lg md:rounded-xl p-4 md:p-8 text-center hover:border-blue-600/50 transition-colors">
              <div className="text-2xl md:text-4xl font-bold text-blue-600 mb-1 md:mb-2">41</div>
              <p className="text-xs md:text-sm text-gray-400">{isArabic ? 'معلم' : 'Landmarks'}</p>
              <p className="text-xs text-gray-500 mt-1 md:mt-2">
                {isArabic ? 'معالم تاريخية' : 'Historical sites'}
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-900/20 to-purple-800/10 border border-purple-600/30 rounded-lg md:rounded-xl p-4 md:p-8 text-center hover:border-purple-600/50 transition-colors">
              <div className="text-2xl md:text-4xl font-bold text-purple-600 mb-1 md:mb-2">7</div>
              <p className="text-xs md:text-sm text-gray-400">{isArabic ? 'محطات' : 'Stops'}</p>
              <p className="text-xs text-gray-500 mt-1 md:mt-2">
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

import React from 'react';
import { Link } from 'wouter';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { StageCard } from '../components/StageCard';
import { stages } from '../fixtures';
import { MapPin, Compass, Users, Landmark, Download } from 'lucide-react';

interface HomeProps {
  language: 'ar' | 'en';
  onLanguageChange: (lang: 'ar' | 'en') => void;
}

export default function Home({ language = 'ar', onLanguageChange = () => {} }: HomeProps) {
  const isArabic = language === 'ar';
  const dir = isArabic ? 'rtl' : 'ltr';
  const currentStage = 1;

  const content = isArabic ? {
    title: 'على خطاه',
    subtitle: 'مسار الهجرة النبوية',
    description: 'تجربة تفاعلية غامرة تحكي قصة الهجرة من غار ثور إلى مسجد قباء',
    cta: 'ابدأ الرحلة',
    brochure: 'تحميل البروشور',
    stats: {
      distance: 'المسافة الكلية',
      days: 'مدة الرحلة',
      sites: 'معالم تاريخية',
      stops: 'محطات المبيت'
    },
    journey: 'المسار التفاعلي',
    journeyDesc: 'اتبع خطوات النبي ﷽عبر 8 محطات تاريخية مع ألغاز تفاعلية وتأملات روحية',
    about: 'عن المشروع',
    aboutDesc: 'على خطاه هو مشروع تفاعلي يهدف إلى إحياء ذكرى الهجرة النبوية من خلال تجربة رقمية غامرة تجمع بين التاريخ والروحانية والتكنولوجيا الحديثة.',
  } : {
    title: 'Ala Khutah',
    subtitle: 'The Hijra Path',
    description: 'An immersive interactive experience that tells the story of the Hijra from Cave of Thawr to Masjid Quba',
    cta: 'Start Journey',
    brochure: 'Download Brochure',
    stats: {
      distance: 'Total Distance',
      days: 'Journey Duration',
      sites: 'Historical Sites',
      stops: 'Overnight Stops'
    },
    journey: 'Interactive Journey',
    journeyDesc: 'Follow the Prophet\'s footsteps through 8 historical stations with interactive puzzles and spiritual reflections',
    about: 'About the Project',
    aboutDesc: 'Ala Khutah is an interactive project aimed at reviving the memory of the Prophet\'s Hijra through an immersive digital experience that combines history, spirituality, and modern technology.',
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900" dir={dir}>
      <Header language={language} onLanguageChange={onLanguageChange} />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* الخلفية */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"></div>
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full h-96 bg-gradient-to-b from-amber-600/10 to-transparent blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-emerald-600/5 to-transparent blur-3xl"></div>
        </div>

        {/* المحتوى */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          {/* الشعار الكبير */}
          <div className="mb-8 flex justify-center">
            <div className="w-24 h-24 bg-gradient-to-br from-amber-600 to-amber-700 rounded-2xl flex items-center justify-center shadow-2xl shadow-amber-600/50">
              <img 
                src="/images/alakhutah-logo.webp" 
                alt="على خطاه" 
                className="w-20 h-20"
              />
            </div>
          </div>

          {/* العنوان الرئيسي */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
            {content.title}
          </h1>

          {/* الوصف الفرعي */}
          <p className="text-2xl md:text-3xl text-amber-600 font-semibold mb-8">
            {content.subtitle}
          </p>

          {/* الوصف */}
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-12 leading-relaxed">
            {content.description}
          </p>

          {/* الأزرار */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/journey">
              <a className="px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-amber-600/50 inline-block">
                {content.cta}
              </a>
            </Link>
            <Link href="/brochure">
              <a className="flex items-center justify-center gap-2 px-8 py-4 border-2 border-amber-600 text-amber-600 hover:bg-amber-600/10 font-bold rounded-lg transition-all duration-300">
                <Download size={20} />
                {isArabic ? 'تحميل البروشور' : 'Download Brochure'}
              </a>
            </Link>
          </div>

          {/* الإحصائيات */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-amber-600/20 rounded-lg p-6 hover:border-amber-600/50 transition-colors">
              <div className="text-3xl font-bold text-amber-600 mb-2">470</div>
              <div className="text-sm text-gray-400">{content.stats.distance}</div>
              <div className="text-xs text-gray-500 mt-1">km</div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm border border-amber-600/20 rounded-lg p-6 hover:border-amber-600/50 transition-colors">
              <div className="text-3xl font-bold text-amber-600 mb-2">8</div>
              <div className="text-sm text-gray-400">{content.stats.days}</div>
              <div className="text-xs text-gray-500 mt-1">{isArabic ? 'أيام' : 'days'}</div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm border border-amber-600/20 rounded-lg p-6 hover:border-amber-600/50 transition-colors">
              <div className="text-3xl font-bold text-amber-600 mb-2">41</div>
              <div className="text-sm text-gray-400">{content.stats.sites}</div>
              <div className="text-xs text-gray-500 mt-1">{isArabic ? 'معلم' : 'sites'}</div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm border border-amber-600/20 rounded-lg p-6 hover:border-amber-600/50 transition-colors">
              <div className="text-3xl font-bold text-amber-600 mb-2">7</div>
              <div className="text-sm text-gray-400">{content.stats.stops}</div>
              <div className="text-xs text-gray-500 mt-1">{isArabic ? 'محطات' : 'stops'}</div>
            </div>
          </div>
        </div>

        {/* السهم للأسفل */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="text-amber-600 text-2xl">↓</div>
        </div>
      </section>

      {/* قسم المسار التفاعلي */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {content.journey}
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              {content.journeyDesc}
            </p>
          </div>

          {/* عرض المحطات */}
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

          {/* زر عرض جميع المحطات */}
          <div className="text-center mt-12">
            <Link href="/journey">
              <a className="inline-block px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-amber-600/50">
                {isArabic ? 'عرض المسار الكامل' : 'View Full Journey'}
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* قسم عن المشروع */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* الصورة */}
            <div className="relative h-96 rounded-xl overflow-hidden">
              <img 
                src="/images/stages/masjid-quba.jpg" 
                alt="مسجد قباء"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent"></div>
            </div>

            {/* النص */}
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                {content.about}
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                {content.aboutDesc}
              </p>

              {/* الميزات */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} className="text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">
                      {isArabic ? 'محطات تاريخية' : 'Historical Stations'}
                    </h3>
                    <p className="text-gray-400 text-sm">
                      {isArabic 
                        ? '8 محطات تاريخية مع معلومات دقيقة وصور حقيقية' 
                        : '8 historical stations with accurate information'
                      }
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Compass size={24} className="text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">
                      {isArabic ? 'ألغاز تفاعلية' : 'Interactive Puzzles'}
                    </h3>
                    <p className="text-gray-400 text-sm">
                      {isArabic 
                        ? 'ألغاز تاريخية تفاعلية لكل محطة' 
                        : 'Interactive historical puzzles for each station'
                      }
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users size={24} className="text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">
                      {isArabic ? 'مرشد ذكي' : 'AI Guide'}
                    </h3>
                    <p className="text-gray-400 text-sm">
                      {isArabic 
                        ? 'مرشد ذكي يساعدك في الرحلة' 
                        : 'AI-powered guide to assist your journey'
                      }
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Landmark size={24} className="text-amber-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">
                      {isArabic ? '41 معلم تاريخي' : '41 Historical Landmarks'}
                    </h3>
                    <p className="text-gray-400 text-sm">
                      {isArabic 
                        ? 'معلومات شاملة عن المعالم التاريخية' 
                        : 'Comprehensive information about landmarks'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer language={language} />
    </div>
  );
}

import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Zap, Users, Compass } from 'lucide-react';

interface ExperiencesProps {
  language: 'ar' | 'en';
  onLanguageChange: (lang: 'ar' | 'en') => void;
}

const experiences = [
  {
    id: 1,
    nameAr: 'تجربة المشي',
    nameEn: 'Walking Experience',
    descriptionAr: 'اتبع المسار سيراً على الأقدام وشعر بتفاصيل الطريق',
    descriptionEn: 'Follow the route on foot and experience the journey details',
    icon: '🚶',
    color: 'from-blue-600 to-blue-700',
    features: [
      { ar: 'خريطة تفاعلية', en: 'Interactive Map' },
      { ar: 'معلومات جغرافية', en: 'Geographic Info' },
      { ar: 'نصائح السلامة', en: 'Safety Tips' },
    ],
  },
  {
    id: 2,
    nameAr: 'تجربة الإبل',
    nameEn: 'Camel Experience',
    descriptionAr: 'عش تجربة الرحلة كما عاشها النبي ﷺ على الإبل',
    descriptionEn: 'Experience the journey as the Prophet ﷺ did on camels',
    icon: '🐪',
    color: 'from-amber-600 to-amber-700',
    features: [
      { ar: 'محاكاة واقعية', en: 'Realistic Simulation' },
      { ar: 'معلومات تاريخية', en: 'Historical Info' },
      { ar: 'صور ومقاطع', en: 'Photos & Videos' },
    ],
  },
  {
    id: 3,
    nameAr: 'تجربة السيارات',
    nameEn: 'Vehicle Experience',
    descriptionAr: 'رحلة حديثة عبر المسار التاريخي بالسيارة',
    descriptionEn: 'A modern journey through the historical route by vehicle',
    icon: '🚗',
    color: 'from-red-600 to-red-700',
    features: [
      { ar: 'مسارات محددة', en: 'Defined Routes' },
      { ar: 'نقاط توقف', en: 'Stop Points' },
      { ar: 'معلومات الطريق', en: 'Road Info' },
    ],
  },
  {
    id: 4,
    nameAr: 'تجربة جماعية',
    nameEn: 'Group Experience',
    descriptionAr: 'رحلة جماعية مع مرشدين متخصصين',
    descriptionEn: 'A group journey with specialized guides',
    icon: '👥',
    color: 'from-green-600 to-green-700',
    features: [
      { ar: 'مرشدون خبراء', en: 'Expert Guides' },
      { ar: 'جدول منظم', en: 'Organized Schedule' },
      { ar: 'تفاعل اجتماعي', en: 'Social Interaction' },
    ],
  },
];

export default function Experiences({ language = 'ar', onLanguageChange = () => {} }: ExperiencesProps) {
  const isArabic = language === 'ar';
  const dir = isArabic ? 'rtl' : 'ltr';
  const [selectedExperience, setSelectedExperience] = useState<number | null>(null);

  const content = isArabic ? {
    title: 'التجارب والأنشطة',
    subtitle: 'اختر طريقتك لعيش الرحلة',
    description: 'توفر لك عدة طرق لتجربة مسار الهجرة النبوية',
    selectExperience: 'اختر التجربة',
    features: 'الميزات',
  } : {
    title: 'Experiences & Activities',
    subtitle: 'Choose your way to experience the journey',
    description: 'Multiple ways to experience the Prophet\'s Hijra route',
    selectExperience: 'Select Experience',
    features: 'Features',
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900" dir={dir}>
      <Header language={language} onLanguageChange={onLanguageChange} />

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

      {/* التجارب */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {experiences.map((experience) => (
              <div
                key={experience.id}
                className={`group bg-gradient-to-br ${experience.color} p-1 rounded-2xl cursor-pointer transition-all duration-300 hover:shadow-2xl hover:shadow-${experience.color.split('-')[1]}-600/30`}
                onClick={() => setSelectedExperience(selectedExperience === experience.id ? null : experience.id)}
              >
                <div className="bg-slate-900 rounded-2xl p-8 h-full">
                  {/* الأيقونة */}
                  <div className="text-6xl mb-4">{experience.icon}</div>

                  {/* العنوان */}
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {isArabic ? experience.nameAr : experience.nameEn}
                  </h3>

                  {/* الوصف */}
                  <p className="text-gray-400 mb-6">
                    {isArabic ? experience.descriptionAr : experience.descriptionEn}
                  </p>

                  {/* الميزات */}
                  {selectedExperience === experience.id && (
                    <div className="mt-6 pt-6 border-t border-slate-700 space-y-3">
                      <h4 className="font-semibold text-amber-600">
                        {content.features}
                      </h4>
                      <ul className="space-y-2">
                        {experience.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-gray-300 text-sm">
                            <span className="w-2 h-2 bg-amber-600 rounded-full"></span>
                            {isArabic ? feature.ar : feature.en}
                          </li>
                        ))}
                      </ul>
                      <button className="w-full mt-4 px-4 py-2 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold rounded-lg transition-all">
                        {isArabic ? 'اختر هذه التجربة' : 'Choose This Experience'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* معلومات إضافية */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 border border-amber-600/20 rounded-xl p-8 text-center">
              <Zap size={40} className="text-amber-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">
                {isArabic ? 'سريعة وسهلة' : 'Fast & Easy'}
              </h3>
              <p className="text-gray-400">
                {isArabic 
                  ? 'ابدأ الرحلة بسهولة من أي مكان'
                  : 'Start the journey easily from anywhere'
                }
              </p>
            </div>

            <div className="bg-slate-800/50 border border-amber-600/20 rounded-xl p-8 text-center">
              <Users size={40} className="text-amber-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">
                {isArabic ? 'تجارب متنوعة' : 'Diverse Experiences'}
              </h3>
              <p className="text-gray-400">
                {isArabic 
                  ? 'اختر ما يناسبك من طرق متعددة'
                  : 'Choose what suits you from multiple ways'
                }
              </p>
            </div>

            <div className="bg-slate-800/50 border border-amber-600/20 rounded-xl p-8 text-center">
              <Compass size={40} className="text-amber-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">
                {isArabic ? 'مرشد متخصص' : 'Expert Guide'}
              </h3>
              <p className="text-gray-400">
                {isArabic 
                  ? 'مرشد ذكي يساعدك في كل خطوة'
                  : 'AI guide assists you every step'
                }
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer language={language} />
    </div>
  );
}

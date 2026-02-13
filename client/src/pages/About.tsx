import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Heart, Zap, Globe, Users } from 'lucide-react';

interface AboutProps {
  language: 'ar' | 'en';
  onLanguageChange: (lang: 'ar' | 'en') => void;
}

export default function About({ language = 'ar', onLanguageChange = () => {} }: AboutProps) {
  const isArabic = language === 'ar';
  const dir = isArabic ? 'rtl' : 'ltr';

  const content = isArabic ? {
    title: 'حول المشروع',
    subtitle: 'على خطاه – مسار الهجرة النبوية',
    mission: 'رسالتنا',
    missionText: 'إحياء ذكرى الهجرة النبوية من خلال تجربة رقمية تفاعلية غامرة تجمع بين التاريخ والروحانية والتكنولوجيا الحديثة.',
    vision: 'رؤيتنا',
    visionText: 'بناء جسر بين الماضي والحاضر، وتقديم تجربة تاريخية فريدة تلهم الأجيال الجديدة وتعمق فهمهم للهجرة النبوية.',
    values: 'قيمنا',
    team: 'فريقنا',
    teamDesc: 'فريق متخصص من المؤرخين والمطورين والمصممين يعملون معاً لإنشاء تجربة استثنائية.',
  } : {
    title: 'About the Project',
    subtitle: 'Ala Khutah – The Prophet\'s Hijra Path',
    mission: 'Our Mission',
    missionText: 'To revive the memory of the Prophet\'s Hijra through an immersive interactive digital experience that combines history, spirituality, and modern technology.',
    vision: 'Our Vision',
    visionText: 'To build a bridge between the past and present, offering a unique historical experience that inspires new generations and deepens their understanding of the Prophet\'s Hijra.',
    values: 'Our Values',
    team: 'Our Team',
    teamDesc: 'A specialized team of historians, developers, and designers working together to create an exceptional experience.',
  };

  const values = isArabic ? [
    { icon: '📚', title: 'الدقة التاريخية', description: 'معلومات تاريخية دقيقة وموثوقة' },
    { icon: '✨', title: 'الابتكار', description: 'استخدام أحدث التقنيات الرقمية' },
    { icon: '❤️', title: 'الروحانية', description: 'احترام القيم الدينية والثقافية' },
    { icon: '🌍', title: 'الشمول', description: 'تجربة متاحة للجميع بلغات متعددة' },
  ] : [
    { icon: '📚', title: 'Historical Accuracy', description: 'Accurate and reliable historical information' },
    { icon: '✨', title: 'Innovation', description: 'Using the latest digital technologies' },
    { icon: '❤️', title: 'Spirituality', description: 'Respecting religious and cultural values' },
    { icon: '🌍', title: 'Inclusivity', description: 'Experience available to everyone in multiple languages' },
  ];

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
        </div>
      </section>

      {/* الرسالة والرؤية */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* الرسالة */}
            <div className="bg-gradient-to-br from-amber-900/20 to-amber-800/10 border border-amber-600/30 rounded-xl p-8">
              <h2 className="text-3xl font-bold text-amber-600 mb-4">
                {content.mission}
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                {content.missionText}
              </p>
            </div>

            {/* الرؤية */}
            <div className="bg-gradient-to-br from-emerald-900/20 to-emerald-800/10 border border-emerald-600/30 rounded-xl p-8">
              <h2 className="text-3xl font-bold text-emerald-600 mb-4">
                {content.vision}
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                {content.visionText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* القيم */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-white mb-16 text-center">
            {content.values}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border border-amber-600/20 rounded-xl p-6 text-center hover:border-amber-600/50 transition-colors"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-400">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* الفريق */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-white mb-8 text-center">
            {content.team}
          </h2>
          <p className="text-lg text-gray-400 text-center max-w-2xl mx-auto mb-16">
            {content.teamDesc}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { role: isArabic ? 'التاريخ' : 'History', icon: '📚' },
              { role: isArabic ? 'التطوير' : 'Development', icon: '💻' },
              { role: isArabic ? 'التصميم' : 'Design', icon: '🎨' },
            ].map((member, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border border-amber-600/20 rounded-xl p-8 text-center"
              >
                <div className="text-5xl mb-4">{member.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {member.role}
                </h3>
                <p className="text-gray-400">
                  {isArabic 
                    ? 'متخصصون في مجالهم'
                    : 'Specialists in their field'
                  }
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* الإحصائيات */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-slate-800/50 border border-amber-600/20 rounded-xl p-6 text-center">
              <div className="text-4xl font-bold text-amber-600 mb-2">470</div>
              <p className="text-gray-400">
                {isArabic ? 'كيلومتر' : 'Kilometers'}
              </p>
            </div>
            <div className="bg-slate-800/50 border border-amber-600/20 rounded-xl p-6 text-center">
              <div className="text-4xl font-bold text-amber-600 mb-2">8</div>
              <p className="text-gray-400">
                {isArabic ? 'محطات' : 'Stations'}
              </p>
            </div>
            <div className="bg-slate-800/50 border border-amber-600/20 rounded-xl p-6 text-center">
              <div className="text-4xl font-bold text-amber-600 mb-2">41</div>
              <p className="text-gray-400">
                {isArabic ? 'معالم' : 'Landmarks'}
              </p>
            </div>
            <div className="bg-slate-800/50 border border-amber-600/20 rounded-xl p-6 text-center">
              <div className="text-4xl font-bold text-amber-600 mb-2">2</div>
              <p className="text-gray-400">
                {isArabic ? 'لغات' : 'Languages'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* الاتصال */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-8">
            {isArabic ? 'تواصل معنا' : 'Get in Touch'}
          </h2>
          <p className="text-gray-400 mb-8">
            {isArabic 
              ? 'هل لديك أسئلة أو اقتراحات؟ نود أن نسمع منك.'
              : 'Have questions or suggestions? We\'d love to hear from you.'
            }
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-amber-600/50">
            {isArabic ? 'أرسل رسالة' : 'Send Message'}
          </button>
        </div>
      </section>

      <Footer language={language} />
    </div>
  );
}

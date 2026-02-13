import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Download, FileText, Share2 } from 'lucide-react';

interface BrochureProps {
  language: 'ar' | 'en';
  onLanguageChange: (lang: 'ar' | 'en') => void;
}

export default function Brochure({ language = 'ar', onLanguageChange = () => {} }: BrochureProps) {
  const isArabic = language === 'ar';
  const dir = isArabic ? 'rtl' : 'ltr';

  const content = isArabic ? {
    title: 'البروشور الرسمي',
    subtitle: 'حمل دليل الهجرة النبوية الشامل',
    description: 'دليل كامل يحتوي على معلومات تفصيلية عن مسار الهجرة والمحطات التاريخية',
    downloadBtn: 'تحميل البروشور',
    shareBtn: 'شارك',
    fileSize: 'حجم الملف: 1.4 MB',
    format: 'صيغة: PDF',
    pages: 'عدد الصفحات: متعدد',
    includes: 'يتضمن البروشور:',
    features: [
      'خريطة تفاعلية للمسار',
      'معلومات عن 8 محطات رئيسية',
      'صور تاريخية عالية الجودة',
      'نبذات تاريخية شاملة',
      'تأملات روحية',
      'معلومات جغرافية دقيقة',
      'نصائح للزوار',
      'معلومات الاتصال والمراجع',
    ],
  } : {
    title: 'Official Brochure',
    subtitle: 'Download the comprehensive Hijra guide',
    description: 'A complete guide with detailed information about the Hijra route and historical stations',
    downloadBtn: 'Download Brochure',
    shareBtn: 'Share',
    fileSize: 'File Size: 1.4 MB',
    format: 'Format: PDF',
    pages: 'Pages: Multiple',
    includes: 'The brochure includes:',
    features: [
      'Interactive route map',
      'Information about 8 main stations',
      'High-quality historical photos',
      'Comprehensive historical notes',
      'Spiritual reflections',
      'Accurate geographic information',
      'Visitor tips',
      'Contact information and references',
    ],
  };

  const handleDownload = () => {
    // تحميل البروشور من الملف الثابت
    const link = document.createElement('a');
    link.href = '/alakhutah-brochure.pdf';
    link.download = 'alakhutah-brochure.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: isArabic ? 'البروشور الرسمي - على خطاه' : 'Official Brochure - Ala Khutah',
          text: isArabic ? 'حمل دليل الهجرة النبوية الشامل' : 'Download the comprehensive Hijra guide',
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share failed:', err);
      }
    } else {
      // Fallback: نسخ الرابط
      navigator.clipboard.writeText(window.location.href);
      alert(isArabic ? 'تم نسخ الرابط' : 'Link copied');
    }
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

      {/* محتوى البروشور */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            {/* معاينة الملف */}
            <div className="lg:col-span-1">
              <div className="bg-gradient-to-br from-amber-600 to-amber-700 p-1 rounded-2xl">
                <div className="bg-slate-900 rounded-2xl p-8 flex flex-col items-center justify-center h-96">
                  <FileText size={80} className="text-amber-600 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-4 text-center">
                    {isArabic ? 'البروشور الرسمي' : 'Official Brochure'}
                  </h3>
                  <div className="space-y-2 text-sm text-gray-400 text-center">
                    <p>{content.fileSize}</p>
                    <p>{content.format}</p>
                    <p>{content.pages}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* المحتوى والأزرار */}
            <div className="lg:col-span-2 space-y-8">
              {/* الميزات */}
              <div>
                <h2 className="text-3xl font-bold text-white mb-6">
                  {content.includes}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {content.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-white text-sm font-bold">✓</span>
                      </div>
                      <p className="text-gray-300">{feature}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* الأزرار */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleDownload}
                  className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-amber-600/50"
                >
                  <Download size={20} />
                  {content.downloadBtn}
                </button>
                <button
                  onClick={handleShare}
                  className="flex items-center justify-center gap-2 px-8 py-4 border-2 border-amber-600 text-amber-600 hover:bg-amber-600/10 font-bold rounded-lg transition-all duration-300"
                >
                  <Share2 size={20} />
                  {content.shareBtn}
                </button>
              </div>

              {/* معلومات إضافية */}
              <div className="bg-slate-800/50 border border-amber-600/20 rounded-xl p-6">
                <p className="text-gray-400 text-sm leading-relaxed">
                  {isArabic
                    ? 'البروشور الرسمي لمشروع على خطاه يحتوي على معلومات شاملة عن مسار الهجرة النبوية من غار ثور إلى مسجد قباء. يتضمن الدليل خرائط تفاعلية وصور تاريخية وتأملات روحية ومعلومات جغرافية دقيقة.'
                    : 'The official brochure of the Ala Khutah project contains comprehensive information about the Prophet\'s Hijra route from Cave of Thawr to Masjid Quba. The guide includes interactive maps, historical photos, spiritual reflections, and accurate geographic information.'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* معلومات إضافية */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">
            {isArabic ? 'معلومات عن البروشور' : 'About the Brochure'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 border border-amber-600/20 rounded-xl p-8">
              <div className="text-4xl font-bold text-amber-600 mb-4">32</div>
              <h3 className="text-xl font-bold text-white mb-2">
                {isArabic ? 'صفحة' : 'Pages'}
              </h3>
              <p className="text-gray-400">
                {isArabic 
                  ? 'محتوى شامل وغني بالمعلومات'
                  : 'Comprehensive and information-rich content'
                }
              </p>
            </div>

            <div className="bg-slate-800/50 border border-amber-600/20 rounded-xl p-8">
              <div className="text-4xl font-bold text-amber-600 mb-4">41</div>
              <h3 className="text-xl font-bold text-white mb-2">
                {isArabic ? 'معلم تاريخي' : 'Historical Sites'}
              </h3>
              <p className="text-gray-400">
                {isArabic 
                  ? 'معلومات مفصلة عن كل معلم'
                  : 'Detailed information about each site'
                }
              </p>
            </div>

            <div className="bg-slate-800/50 border border-amber-600/20 rounded-xl p-8">
              <div className="text-4xl font-bold text-amber-600 mb-4">470</div>
              <h3 className="text-xl font-bold text-white mb-2">
                {isArabic ? 'كيلومتر' : 'Kilometers'}
              </h3>
              <p className="text-gray-400">
                {isArabic 
                  ? 'المسافة الكاملة للمسار'
                  : 'Complete route distance'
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

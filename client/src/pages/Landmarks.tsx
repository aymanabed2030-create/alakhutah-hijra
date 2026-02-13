import React, { useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { Search, MapPin, Calendar } from 'lucide-react';

interface LandmarksProps {
  language: 'ar' | 'en';
  onLanguageChange: (lang: 'ar' | 'en') => void;
}

const landmarks = [
  {
    id: 1,
    nameAr: 'غار ثور',
    nameEn: 'Cave of Thawr',
    descriptionAr: 'الكهف الذي اختبأ فيه النبي ﷺ وأبو بكر من المشركين',
    descriptionEn: 'The cave where the Prophet ﷺ and Abu Bakr hid from the Quraysh',
    locationAr: 'جنوب مكة المكرمة',
    locationEn: 'South of Mecca',
    imageUrl: '/images/stages/ghar-thur.jpg',
  },
  {
    id: 2,
    nameAr: 'جبل أسفان',
    nameEn: 'Mount Asfan',
    descriptionAr: 'موقع استراحة مهمة في طريق الهجرة',
    descriptionEn: 'An important rest stop on the Hijra route',
    locationAr: 'طريق المدينة',
    locationEn: 'On the way to Medina',
    imageUrl: '/images/stages/asfan.jpg',
  },
  {
    id: 3,
    nameAr: 'خيمة أم معبد',
    nameEn: 'Tent of Umm Maabad',
    descriptionAr: 'حيث استقبلت أم معبد النبي ﷺ وأكرمته',
    descriptionEn: 'Where Umm Maabad received and honored the Prophet ﷺ',
    locationAr: 'وادي الأرك',
    locationEn: 'Wadi Al-Ark',
    imageUrl: '/images/stages/umm-maabad.jpg',
  },
  {
    id: 4,
    nameAr: 'موقع سراقة',
    nameEn: 'Saraqah\'s Location',
    descriptionAr: 'حيث حاول سراقة بن مالك اللحاق بالنبي ﷺ',
    descriptionEn: 'Where Saraqah ibn Malik tried to catch up with the Prophet ﷺ',
    locationAr: 'الصحراء',
    locationEn: 'The Desert',
    imageUrl: '/images/stages/saraqah.jpg',
  },
  {
    id: 5,
    nameAr: 'وادي لقف',
    nameEn: 'Wadi Laqaf',
    descriptionAr: 'وادي تاريخي على طريق الهجرة',
    descriptionEn: 'A historical valley on the Hijra route',
    locationAr: 'منطقة نجد',
    locationEn: 'Najd Region',
    imageUrl: '/images/stages/wadi-laqaf.jpg',
  },
  {
    id: 6,
    nameAr: 'وادي القاحة',
    nameEn: 'Wadi Al-Qaha',
    descriptionAr: 'محطة مهمة في الرحلة',
    descriptionEn: 'An important station on the journey',
    locationAr: 'طريق المدينة',
    locationEn: 'On the way to Medina',
    imageUrl: '/images/stages/wadi-qaha.jpg',
  },
  {
    id: 7,
    nameAr: 'الجثجاثة',
    nameEn: 'Al-Jathajatha',
    descriptionAr: 'محطة قبل الوصول إلى المدينة',
    descriptionEn: 'A station before reaching Medina',
    locationAr: 'شمال المدينة',
    locationEn: 'North of Medina',
    imageUrl: '/images/stages/jathajatha.jpg',
  },
  {
    id: 8,
    nameAr: 'مسجد قباء',
    nameEn: 'Masjid Quba',
    descriptionAr: 'أول مسجد بني في الإسلام',
    descriptionEn: 'The first mosque built in Islam',
    locationAr: 'المدينة المنورة',
    locationEn: 'Medina',
    imageUrl: '/images/stages/masjid-quba.jpg',
  },
];

export default function Landmarks({ language = 'ar', onLanguageChange = () => {} }: LandmarksProps) {
  const isArabic = language === 'ar';
  const dir = isArabic ? 'rtl' : 'ltr';
  const [searchTerm, setSearchTerm] = useState('');

  const content = isArabic ? {
    title: 'المعالم التاريخية',
    subtitle: 'اكتشف 41 معلم تاريخي على طريق الهجرة',
    search: 'ابحث عن معلم...',
    noResults: 'لم يتم العثور على نتائج',
  } : {
    title: 'Historical Landmarks',
    subtitle: 'Discover 41 historical sites on the Hijra route',
    search: 'Search for a landmark...',
    noResults: 'No results found',
  };

  const filteredLandmarks = landmarks.filter(landmark => {
    const searchLower = searchTerm.toLowerCase();
    const name = isArabic ? landmark.nameAr : landmark.nameEn;
    const description = isArabic ? landmark.descriptionAr : landmark.descriptionEn;
    return name.toLowerCase().includes(searchLower) || description.toLowerCase().includes(searchLower);
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900" dir={dir}>
      <Header language={language} onLanguageChange={onLanguageChange} />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            {content.title}
          </h1>
          <p className="text-xl text-gray-400 mb-8">
            {content.subtitle}
          </p>

          {/* شريط البحث */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-amber-600" size={20} />
            <input
              type="text"
              placeholder={content.search}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-4 pr-12 py-4 bg-slate-800 border-2 border-amber-600/30 focus:border-amber-600 rounded-lg text-white placeholder-gray-500 focus:outline-none transition-colors"
            />
          </div>
        </div>
      </section>

      {/* المعالم */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4">
          {filteredLandmarks.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">{content.noResults}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredLandmarks.map((landmark) => (
                <div
                  key={landmark.id}
                  className="group bg-slate-800/50 border border-amber-600/20 hover:border-amber-600/50 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-amber-600/20"
                >
                  {/* الصورة */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={landmark.imageUrl}
                      alt={isArabic ? landmark.nameAr : landmark.nameEn}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent"></div>
                  </div>

                  {/* المحتوى */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-amber-600 mb-2">
                      {isArabic ? landmark.nameAr : landmark.nameEn}
                    </h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                      {isArabic ? landmark.descriptionAr : landmark.descriptionEn}
                    </p>

                    {/* الموقع */}
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                      <MapPin size={16} className="text-amber-600 flex-shrink-0" />
                      <span>{isArabic ? landmark.locationAr : landmark.locationEn}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer language={language} />
    </div>
  );
}

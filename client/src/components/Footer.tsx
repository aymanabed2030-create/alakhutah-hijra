import React from 'react';
import { MapPin, Mail, Phone, Facebook, Twitter, Instagram } from 'lucide-react';

interface FooterProps {
  language: 'ar' | 'en';
}

export const Footer: React.FC<FooterProps> = ({ language }) => {
  const isArabic = language === 'ar';
  const dir = isArabic ? 'rtl' : 'ltr';

  const content = isArabic ? {
    title: 'على خطاه',
    subtitle: 'مسار الهجرة النبوية',
    description: 'تجربة تفاعلية غامرة تحكي قصة الهجرة من غار ثور إلى مسجد قباء',
    quickLinks: 'الروابط السريعة',
    contact: 'تواصل معنا',
    followUs: 'تابعنا',
    location: 'المدينة المنورة، المملكة العربية السعودية',
    email: 'info@alakhutah.com',
    phone: '+966 1 234 5678',
    rights: 'جميع الحقوق محفوظة © 2026 على خطاه',
    links: [
      { label: 'الرئيسية', path: '/' },
      { label: 'المسار التفاعلي', path: '/journey' },
      { label: 'المعالم التاريخية', path: '/landmarks' },
      { label: 'سياسة الخصوصية', path: '/privacy' },
    ]
  } : {
    title: 'Ala Khutah',
    subtitle: 'The Hijra Path',
    description: 'An immersive interactive experience that tells the story of the Hijra from Cave of Thawr to Masjid Quba',
    quickLinks: 'Quick Links',
    contact: 'Contact Us',
    followUs: 'Follow Us',
    location: 'Medina, Saudi Arabia',
    email: 'info@alakhutah.com',
    phone: '+966 1 234 5678',
    rights: 'All rights reserved © 2026 Ala Khutah',
    links: [
      { label: 'Home', path: '/' },
      { label: 'Interactive Journey', path: '/journey' },
      { label: 'Historical Sites', path: '/landmarks' },
      { label: 'Privacy Policy', path: '/privacy' },
    ]
  };

  return (
    <footer 
      className="bg-gradient-to-b from-slate-900 to-slate-950 border-t border-amber-600/30 mt-20"
      dir={dir}
    >
      {/* الخط الزخرفي العلوي */}
      <div className="h-1 bg-gradient-to-r from-transparent via-amber-600/50 to-transparent"></div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* عن المشروع */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-amber-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">خ</span>
              </div>
              <div>
                <h3 className="text-lg font-bold text-amber-600">{content.title}</h3>
                <p className="text-xs text-amber-500/70">{content.subtitle}</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              {content.description}
            </p>
          </div>

          {/* الروابط السريعة */}
          <div>
            <h4 className="text-sm font-bold text-amber-600 mb-4 uppercase tracking-wider">
              {content.quickLinks}
            </h4>
            <ul className="space-y-2">
              {content.links.map((link) => (
                <li key={link.path}>
                  <a 
                    href={link.path}
                    className="text-sm text-gray-400 hover:text-amber-600 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* معلومات التواصل */}
          <div>
            <h4 className="text-sm font-bold text-amber-600 mb-4 uppercase tracking-wider">
              {content.contact}
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-amber-600 mt-1 flex-shrink-0" />
                <p className="text-sm text-gray-400">{content.location}</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-amber-600 flex-shrink-0" />
                <a href={`mailto:${content.email}`} className="text-sm text-gray-400 hover:text-amber-600 transition-colors">
                  {content.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-amber-600 flex-shrink-0" />
                <a href={`tel:${content.phone}`} className="text-sm text-gray-400 hover:text-amber-600 transition-colors">
                  {content.phone}
                </a>
              </div>
            </div>
          </div>

          {/* وسائل التواصل الاجتماعي */}
          <div>
            <h4 className="text-sm font-bold text-amber-600 mb-4 uppercase tracking-wider">
              {content.followUs}
            </h4>
            <div className="flex gap-4">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-amber-600 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-amber-600 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
              >
                <Twitter size={18} />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-amber-600 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* الفاصل */}
        <div className="border-t border-slate-700 pt-8">
          <p className="text-center text-sm text-gray-500">
            {content.rights}
          </p>
        </div>
      </div>
    </footer>
  );
};

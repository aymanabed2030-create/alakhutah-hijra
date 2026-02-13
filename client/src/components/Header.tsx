import React, { useState } from 'react';
import { Link } from 'wouter';
import { Menu, X, Globe, Download } from 'lucide-react';

interface HeaderProps {
  language: 'ar' | 'en';
  onLanguageChange: (lang: 'ar' | 'en') => void;
}

export const Header: React.FC<HeaderProps> = ({ language, onLanguageChange }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isArabic = language === 'ar';
  const dir = isArabic ? 'rtl' : 'ltr';

  const navigationItems = isArabic ? [
    { label: 'الرئيسية', path: '/' },
    { label: 'المسار', path: '/journey' },
    { label: 'المعالم', path: '/landmarks' },
    { label: 'التجارب', path: '/experiences' },
    { label: 'البروشور', path: '/brochure' },
    { label: 'حول', path: '/about' },
  ] : [
    { label: 'Home', path: '/' },
    { label: 'Journey', path: '/journey' },
    { label: 'Landmarks', path: '/landmarks' },
    { label: 'Experiences', path: '/experiences' },
    { label: 'Brochure', path: '/brochure' },
    { label: 'About', path: '/about' },
  ];

  return (
    <header 
      className="sticky top-0 z-50 w-full border-b border-amber-600/30 bg-gradient-to-b from-slate-900 to-slate-800 backdrop-blur-sm"
      dir={dir}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* الشعار */}
          <Link href="/">
            <a className="flex items-center gap-3 group cursor-pointer">
              <div className="relative w-12 h-12">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-600 to-amber-700 rounded-lg opacity-20 group-hover:opacity-40 transition-opacity"></div>
                <img 
                  src="/images/alakhutah-logo.webp" 
                  alt="على خطاه" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="text-lg font-bold text-amber-600 leading-tight">على خطاه</span>
                <span className="text-xs text-amber-500/70">مسار الهجرة</span>
              </div>
            </a>
          </Link>

          {/* الملاحة - الديسكتوب */}
          <nav className="hidden md:flex items-center gap-1">
            {navigationItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <a className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-amber-600 transition-colors relative group">
                  {item.label}
                  <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-gradient-to-r from-amber-600 to-transparent group-hover:w-full transition-all duration-300"></span>
                </a>
              </Link>
            ))}
          </nav>

          {/* الأزرار */}
          <div className="flex items-center gap-3">
            {/* زر تحميل البروشور */}
            <Link href="/brochure">
              <a className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-medium transition-all duration-300 hover:shadow-lg hover:shadow-amber-600/50">
                <Download size={16} />
                <span>{isArabic ? 'البروشور' : 'Brochure'}</span>
              </a>
            </Link>

            {/* زر تبديل اللغة */}
            <button
              onClick={() => onLanguageChange(isArabic ? 'en' : 'ar')}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-700/50 hover:bg-slate-600 text-gray-300 hover:text-amber-600 transition-colors text-sm font-medium"
              title={isArabic ? 'English' : 'العربية'}
            >
              <Globe size={16} />
              <span className="hidden sm:inline">{isArabic ? 'EN' : 'AR'}</span>
            </button>

            {/* زر القائمة - الموبايل */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-slate-700 transition-colors"
            >
              {isMenuOpen ? (
                <X size={24} className="text-amber-600" />
              ) : (
                <Menu size={24} className="text-gray-300" />
              )}
            </button>
          </div>
        </div>

        {/* القائمة - الموبايل */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pt-4 border-t border-slate-700 space-y-2">
            {navigationItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <a 
                  className="block px-4 py-2 text-sm font-medium text-gray-300 hover:text-amber-600 hover:bg-slate-700/50 rounded transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              </Link>
            ))}
          </nav>
        )}
      </div>

      {/* الخط الزخرفي */}
      <div className="h-1 bg-gradient-to-r from-transparent via-amber-600/50 to-transparent"></div>
    </header>
  );
};

export const seoConfig = {
  ar: {
    title: 'على خطاه – مسار الهجرة النبوية',
    description: 'تجربة تفاعلية غامرة لمسار الهجرة من غار ثور إلى مسجد قباء مع ألغاز تفاعلية ومرشد ذكي',
    keywords: 'الهجرة النبوية، مسار الهجرة، غار ثور، مسجد قباء، التاريخ الإسلامي، الرحلة التاريخية',
    ogImage: '/images/alakhutah-logo.webp',
    ogType: 'website',
  },
  en: {
    title: 'Ala Khutah – The Prophet\'s Hijra Path',
    description: 'An immersive interactive experience of the Hijra route from Cave of Thawr to Masjid Quba with interactive puzzles and AI guide',
    keywords: 'Prophet\'s Hijra, Hijra route, Cave of Thawr, Masjid Quba, Islamic history, historical journey',
    ogImage: '/images/alakhutah-logo.webp',
    ogType: 'website',
  },
};

export const updateMetaTags = (language: 'ar' | 'en') => {
  const config = seoConfig[language];

  // Update title
  document.title = config.title;

  // Update meta description
  let metaDescription = document.querySelector('meta[name="description"]');
  if (!metaDescription) {
    metaDescription = document.createElement('meta');
    metaDescription.setAttribute('name', 'description');
    document.head.appendChild(metaDescription);
  }
  metaDescription.setAttribute('content', config.description);

  // Update meta keywords
  let metaKeywords = document.querySelector('meta[name="keywords"]');
  if (!metaKeywords) {
    metaKeywords = document.createElement('meta');
    metaKeywords.setAttribute('name', 'keywords');
    document.head.appendChild(metaKeywords);
  }
  metaKeywords.setAttribute('content', config.keywords);

  // Update language
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';

  // Update OG tags
  let ogTitle = document.querySelector('meta[property="og:title"]');
  if (!ogTitle) {
    ogTitle = document.createElement('meta');
    ogTitle.setAttribute('property', 'og:title');
    document.head.appendChild(ogTitle);
  }
  ogTitle.setAttribute('content', config.title);

  let ogDescription = document.querySelector('meta[property="og:description"]');
  if (!ogDescription) {
    ogDescription = document.createElement('meta');
    ogDescription.setAttribute('property', 'og:description');
    document.head.appendChild(ogDescription);
  }
  ogDescription.setAttribute('content', config.description);

  let ogImage = document.querySelector('meta[property="og:image"]');
  if (!ogImage) {
    ogImage = document.createElement('meta');
    ogImage.setAttribute('property', 'og:image');
    document.head.appendChild(ogImage);
  }
  ogImage.setAttribute('content', config.ogImage);

  let ogType = document.querySelector('meta[property="og:type"]');
  if (!ogType) {
    ogType = document.createElement('meta');
    ogType.setAttribute('property', 'og:type');
    document.head.appendChild(ogType);
  }
  ogType.setAttribute('content', config.ogType);
};

export const generateStructuredData = (language: 'ar' | 'en') => {
  const config = seoConfig[language];

  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: config.title,
    description: config.description,
    url: 'https://alakhutah.com',
    image: config.ogImage,
    inLanguage: language,
    creator: {
      '@type': 'Organization',
      name: 'Ala Khutah Team',
    },
  };
};

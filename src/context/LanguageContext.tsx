import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

export type Lang = 'EN' | 'HI' | 'TA';

const DICTIONARY = {
  EN: {
    location: 'Chennai, Tamil Nadu',
    home: 'Home',
    about: 'About Us',
    products: 'Products',
    manufacturing: 'Manufacturing',
    quality: 'Quality',
    sustainability: 'Sustainability',
    contact: 'Contact Us',
    bookQuote: 'Book / Get Quote',
    heroBadge: 'Innovating for a Better Tomorrow',
    heroTitlePrefix: 'Global Manufacturing Solutions for a',
    heroTitleHighlight: 'Smarter Future',
    heroSubtitle:
      'Delivering high-quality products with advanced technology and sustainable practices.',
    bookNow: 'Book Now',
    exploreProducts: 'Explore Products',
    view3d: '3D View',
  },
  TA: {
    location: 'à®šà¯†à®©à¯à®©à¯ˆ, à®¤à®®à®¿à®´à¯à®¨à®¾à®Ÿà¯',
    home: 'à®®à¯à®•à®ªà¯à®ªà¯',
    about: 'à®Žà®™à¯à®•à®³à¯ˆà®ªà¯ à®ªà®±à¯à®±à®¿',
    products: 'à®¤à®¯à®¾à®°à®¿à®ªà¯à®ªà¯à®•à®³à¯',
    manufacturing: 'à®‰à®±à¯à®ªà®¤à¯à®¤à®¿',
    quality: 'à®¤à®°à®®à¯',
    sustainability: 'à®¨à®¿à®²à¯ˆà®¤à¯à®¤à®©à¯à®®à¯ˆ',
    contact: 'à®¤à¯Šà®Ÿà®°à¯à®ªà¯ à®•à¯Šà®³à¯à®³',
    bookQuote: 'à®®à¯à®©à¯à®ªà®¤à®¿à®µà¯ / à®µà®¿à®²à¯ˆà®ªà¯à®ªà®Ÿà¯à®Ÿà®¿à®¯à®²à¯',
    heroBadge: 'à®šà®¿à®±à®¨à¯à®¤ à®¨à®¾à®³à¯ˆà®•à¯à®•à®¾à®© à®ªà¯à®¤à¯à®®à¯ˆ',
    heroTitlePrefix: 'à®ªà¯à®¤à¯à®¤à®¿à®šà®¾à®²à®¿à®¤à¯à®¤à®©à®®à®¾à®© à®Žà®¤à®¿à®°à¯à®•à®¾à®²à®¤à¯à®¤à®¿à®±à¯à®•à®¾à®©',
    heroTitleHighlight: 'à®‰à®²à®•à®³à®¾à®µà®¿à®¯ à®‰à®±à¯à®ªà®¤à¯à®¤à®¿ à®¤à¯€à®°à¯à®µà¯à®•à®³à¯',
    heroSubtitle:
      'à®¨à®µà¯€à®© à®¤à¯Šà®´à®¿à®²à¯à®¨à¯à®Ÿà¯à®ªà®®à¯ à®®à®±à¯à®±à¯à®®à¯ à®¨à®¿à®²à¯ˆà®¯à®¾à®© à®¨à®Ÿà¯ˆà®®à¯à®±à¯ˆà®•à®³à¯à®Ÿà®©à¯ à®‰à®¯à®°à¯à®¤à®° à®¤à®¯à®¾à®°à®¿à®ªà¯à®ªà¯à®•à®³à¯ˆ à®µà®´à®™à¯à®•à¯à®•à®¿à®±à¯‹à®®à¯.',
    bookNow: 'à®‡à®ªà¯à®ªà¯‹à®¤à¯ à®®à¯à®©à¯à®ªà®¤à®¿à®µà¯ à®šà¯†à®¯à¯à®•',
    exploreProducts: 'à®¤à®¯à®¾à®°à®¿à®ªà¯à®ªà¯à®•à®³à¯ˆà®•à¯ à®•à®¾à®£à¯à®•',
    view3d: '3D à®•à®¾à®Ÿà¯à®šà®¿',
  },
  HI: {
    location: 'à¤šà¥‡à¤¨à¥à¤¨à¤ˆ, à¤¤à¤®à¤¿à¤²à¤¨à¤¾à¤¡à¥',
    home: 'à¤¹à¥‹à¤®',
    about: 'à¤¹à¤®à¤¾à¤°à¥‡ à¤¬à¤¾à¤°à¥‡ à¤®à¥‡à¤‚',
    products: 'à¤‰à¤¤à¥à¤ªà¤¾à¤¦',
    manufacturing: 'à¤µà¤¿à¤¨à¤¿à¤°à¥à¤®à¤¾à¤£',
    quality: 'à¤—à¥à¤£à¤µà¤¤à¥à¤¤à¤¾',
    sustainability: 'à¤¸à¥à¤¥à¤¿à¤°à¤¤à¤¾',
    contact: 'à¤¸à¤‚à¤ªà¤°à¥à¤• à¤•à¤°à¥‡à¤‚',
    bookQuote: 'à¤¬à¥à¤• à¤•à¤°à¥‡à¤‚ / à¤•à¥‹à¤Ÿ à¤²à¥‡à¤‚',
    heroBadge: 'à¤¬à¥‡à¤¹à¤¤à¤° à¤•à¤² à¤•à¥‡ à¤²à¤¿à¤ à¤¨à¤µà¤¾à¤šà¤¾à¤°',
    heroTitlePrefix: 'à¤¸à¥à¤®à¤¾à¤°à¥à¤Ÿ à¤­à¤µà¤¿à¤·à¥à¤¯ à¤•à¥‡ à¤²à¤¿à¤',
    heroTitleHighlight: 'à¤µà¥ˆà¤¶à¥à¤µà¤¿à¤• à¤µà¤¿à¤¨à¤¿à¤°à¥à¤®à¤¾à¤£ à¤¸à¤®à¤¾à¤§à¤¾à¤¨',
    heroSubtitle:
      'à¤‰à¤¨à¥à¤¨à¤¤ à¤¤à¤•à¤¨à¥€à¤• à¤”à¤° à¤Ÿà¤¿à¤•à¤¾à¤Š à¤¤à¤°à¥€à¤•à¥‹à¤‚ à¤•à¥‡ à¤¸à¤¾à¤¥ à¤‰à¤šà¥à¤š à¤—à¥à¤£à¤µà¤¤à¥à¤¤à¤¾ à¤µà¤¾à¤²à¥‡ à¤‰à¤¤à¥à¤ªà¤¾à¤¦à¥¤',
    bookNow: 'à¤…à¤­à¥€ à¤¬à¥à¤• à¤•à¤°à¥‡à¤‚',
    exploreProducts: 'à¤‰à¤¤à¥à¤ªà¤¾à¤¦ à¤¦à¥‡à¤–à¥‡à¤‚',
    view3d: '3D à¤¦à¥ƒà¤¶à¥à¤¯',
  },
} as const;

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (typeof DICTIONARY)[Lang];
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'EN',
  setLang: () => {},
  t: DICTIONARY.EN,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('matrixmfg_lang');
    return saved === 'TA' || saved === 'HI' || saved === 'EN' ? saved : 'EN';
  });

  useEffect(() => {
    localStorage.setItem('matrixmfg_lang', lang);
    document.documentElement.lang =
      lang === 'TA' ? 'ta' : lang === 'HI' ? 'hi' : 'en';
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: DICTIONARY[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

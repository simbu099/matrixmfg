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
    location: 'சென்னை, தமிழ்நாடு',
    home: 'முகப்பு',
    about: 'எங்களைப் பற்றி',
    products: 'தயாரிப்புகள்',
    manufacturing: 'உற்பத்தி',
    quality: 'தரம்',
    sustainability: 'நிலைத்தன்மை',
    contact: 'தொடர்பு கொள்ள',
    bookQuote: 'முன்பதிவு / விலைப்பட்டியல்',
    heroBadge: 'சிறந்த நாளைக்கான புதுமை',
    heroTitlePrefix: 'புத்திசாலித்தனமான எதிர்காலத்திற்கான',
    heroTitleHighlight: 'உலகளாவிய உற்பத்தி தீர்வுகள்',
    heroSubtitle:
      'நவீன தொழில்நுட்பம் மற்றும் நிலையான நடைமுறைகளுடன் உயர்தர தயாரிப்புகளை வழங்குகிறோம்.',
    bookNow: 'இப்போது முன்பதிவு செய்க',
    exploreProducts: 'தயாரிப்புகளைக் காண்க',
    view3d: '3D காட்சி',
  },
  HI: {
    location: 'चेन्नई, तमिलनाडु',
    home: 'होम',
    about: 'हमारे बारे में',
    products: 'उत्पाद',
    manufacturing: 'विनिर्माण',
    quality: 'गुणवत्ता',
    sustainability: 'स्थिरता',
    contact: 'संपर्क करें',
    bookQuote: 'बुक करें / कोट लें',
    heroBadge: 'बेहतर कल के लिए नवाचार',
    heroTitlePrefix: 'स्मार्ट भविष्य के लिए',
    heroTitleHighlight: 'वैश्विक विनिर्माण समाधान',
    heroSubtitle:
      'उन्नत तकनीक और टिकाऊ तरीकों के साथ उच्च गुणवत्ता वाले उत्पाद।',
    bookNow: 'अभी बुक करें',
    exploreProducts: 'उत्पाद देखें',
    view3d: '3D दृश्य',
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
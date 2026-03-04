
import React, { useState } from 'react';
import { LOGO_URL } from '../constants';
import { Languages, Check } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface LandingHeaderProps {
  onStartTrial: () => void;
  onLogin: () => void;
  onScrollTo: (id: string) => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
}

const LandingHeader: React.FC<LandingHeaderProps> = ({ onStartTrial, onLogin, onScrollTo, language, onChangeLanguage }) => {
  const [showLangMenu, setShowLangMenu] = useState(false);
  const t = translations[language];

  const langs: Language[] = ['nl', 'en', 'de', 'fr', 'es'];
  const langNames: Record<Language, string> = {
    nl: t.langNl,
    en: t.langEn,
    de: t.langDe,
    fr: t.langFr,
    es: t.langEs
  };
  const langFlags: Record<Language, string> = {
    nl: '🇳🇱',
    en: '🇺🇸',
    de: '🇩🇪',
    fr: '🇫🇷',
    es: '🇪🇸'
  };

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-[100] px-6 py-4 border-b border-[#F3E5D8]">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <img 
            src={LOGO_URL} 
            alt="Dotas Toys Logo" 
            className="h-10 md:h-14 w-auto object-contain"
            onError={(e) => {
              e.currentTarget.src = "https://via.placeholder.com/150x50?text=DOTAS+TOYS";
            }}
          />
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-[#6B5A4E] font-bold">
          <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="hover:text-orange-500 transition-colors">Home</button>
          <button onClick={() => onScrollTo('hoe-werkt-het')} className="hover:text-orange-500 transition-colors">{t.howItWorks}</button>
          <button onClick={() => onScrollTo('faq')} className="hover:text-orange-500 transition-colors">{t.faq}</button>
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <div className="relative">
             <button 
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="p-2 md:p-3 rounded-2xl bg-gray-50 text-gray-500 hover:bg-gray-100 transition-all flex items-center gap-2"
              >
                <Languages className="w-5 h-5" />
                <span className="text-xs font-black uppercase hidden sm:inline">{language}</span>
              </button>
              {showLangMenu && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowLangMenu(false)}></div>
                  <div className="absolute top-full right-0 mt-3 bg-white rounded-3xl shadow-2xl p-2 z-50 border border-gray-100 min-w-[180px] animate-bounce-in overflow-hidden">
                    {langs.map((l) => (
                      <button 
                        key={l}
                        onClick={() => { onChangeLanguage(l); setShowLangMenu(false); }}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl font-bold transition-colors ${language === l ? 'bg-orange-500 text-white' : 'hover:bg-orange-50 text-gray-700'}`}
                      >
                        <span className="flex items-center gap-2">{langFlags[l]} {langNames[l]}</span>
                        {language === l && <Check className="w-4 h-4" />}
                      </button>
                    ))}
                  </div>
                </>
              )}
          </div>
          <button 
            onClick={onLogin}
            className="hidden sm:block text-[#6B5A4E] hover:text-orange-600 font-black transition-colors px-4 py-2"
          >
            {t.login}
          </button>
          <button 
            onClick={onStartTrial}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-2xl font-black shadow-lg shadow-orange-100 transition-all transform hover:scale-105 active:scale-95 text-sm md:text-base"
          >
            {t.startTrial}
          </button>
        </div>
      </div>
    </header>
  );
};

export default LandingHeader;

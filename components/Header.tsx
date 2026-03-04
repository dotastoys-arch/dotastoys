
import React, { useState } from 'react';
import { UserProfile, Language } from '../types';
import { Trophy, Settings, Languages, Check } from 'lucide-react';
import { translations } from '../translations';
import { LOGO_URL } from '../constants';

interface HeaderProps {
  user: UserProfile;
  onOpenParentPortal: () => void;
  onGoHome: () => void;
  onChangeLanguage: (lang: Language) => void;
}

const Header: React.FC<HeaderProps> = ({ user, onOpenParentPortal, onGoHome, onChangeLanguage }) => {
  const [showLangMenu, setShowLangMenu] = useState(false);
  const t = translations[user.language];

  const languages: { code: Language; flag: string; label: string }[] = [
    { code: 'nl', flag: '🇳🇱', label: t.langNl },
    { code: 'en', flag: '🇺🇸', label: t.langEn },
    { code: 'de', flag: '🇩🇪', label: t.langDe },
    { code: 'fr', flag: '🇫🇷', label: t.langFr },
    { code: 'es', flag: '🇪🇸', label: t.langEs },
  ];

  return (
    <header className="bg-white shadow-sm px-4 md:px-6 py-4 flex items-center justify-between rounded-b-[32px] md:rounded-b-[40px] sticky top-0 z-50 border-b border-[#F3E5D8]">
      <button 
        onClick={onGoHome}
        className="flex items-center gap-3 group transition-transform hover:scale-105 active:scale-95"
      >
        <img 
          src={LOGO_URL} 
          alt="Dotas Toys Logo" 
          className="h-8 md:h-12 w-auto object-contain"
          onError={(e) => {
            e.currentTarget.src = "https://via.placeholder.com/150x50?text=DOTAS+TOYS";
          }}
        />
      </button>

      <div className="flex items-center gap-2 md:gap-5">
        {/* Language Switcher */}
        <div className="relative">
          <button 
            onClick={() => setShowLangMenu(!showLangMenu)}
            className={`p-2 md:p-3 rounded-2xl transition-all flex items-center gap-2 ${showLangMenu ? 'bg-orange-100 text-orange-600' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
          >
            <Languages className="w-5 h-5 md:w-6 md:h-6" />
            <span className="text-xs font-black uppercase hidden sm:inline">{user.language}</span>
          </button>

          {showLangMenu && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowLangMenu(false)}></div>
              <div className="absolute top-full right-0 mt-3 bg-white rounded-3xl shadow-2xl p-2 z-50 border border-gray-100 min-w-[180px] animate-bounce-in overflow-hidden">
                {languages.map((lang) => (
                  <button 
                    key={lang.code}
                    onClick={() => { onChangeLanguage(lang.code); setShowLangMenu(false); }}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl font-bold transition-colors ${user.language === lang.code ? 'bg-orange-500 text-white' : 'hover:bg-orange-50 text-gray-700'}`}
                  >
                    <span className="flex items-center gap-2">{lang.flag} {lang.label}</span>
                    {user.language === lang.code && <Check className="w-4 h-4" />}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="bg-orange-50 px-3 md:px-5 py-2 rounded-2xl flex items-center gap-2 border border-orange-100">
          <Trophy className="w-4 h-4 md:w-5 md:h-5 text-orange-500" />
          <span className="font-black text-orange-700 text-xs md:text-sm">{user.points} <span className="hidden sm:inline">{t.points}</span></span>
        </div>

        <div className="flex items-center gap-2 md:gap-3 bg-blue-50 pl-1 pr-3 md:pr-4 py-1 rounded-2xl border border-blue-100">
          <img src={user.avatar} alt="Avatar" className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-white shadow-sm" />
          <div className="hidden md:block">
            <p className="text-sm font-black text-blue-800 leading-tight">{user.name}</p>
            <p className="text-[10px] font-bold text-blue-500 leading-tight uppercase tracking-wider">{t.group} {user.ageGroup}</p>
          </div>
        </div>

        <button 
          onClick={onOpenParentPortal}
          className="p-2 md:p-3 bg-gray-50 hover:bg-gray-100 rounded-2xl transition-colors text-gray-400"
          title={t.parentPortal}
        >
          <Settings className="w-5 h-5 md:w-6 md:h-6" />
        </button>
      </div>
    </header>
  );
};

export default Header;

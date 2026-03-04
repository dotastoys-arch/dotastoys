
import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { LOGO_URL } from '../constants';
import { translations } from '../translations';
import { Language } from '../types';
import DotasCharacter from './DotasCharacter';

interface AuthProps {
  onSuccess: () => void;
  onSwitch: () => void;
  onGoHome: () => void;
  language: Language;
}

const AuthLayout: React.FC<{ children: React.ReactNode; giraffeText: string; language: Language; variant: any }> = ({ children, giraffeText, language, variant }) => {
  return (
    <div className="min-h-screen bg-[#FFFBF5] flex flex-col items-center justify-center p-4 md:p-8 font-sans">
      <div className="mb-6 flex flex-col items-center max-w-lg w-full">
        {/* Themed Dotas instead of just logo */}
        <div className="mb-8">
           <DotasCharacter variant={variant} mood="happy" speechBubble={giraffeText} />
        </div>
      </div>

      <div className="w-full max-w-md animate-fade-in-up">
        {children}
      </div>
    </div>
  );
};

export const LoginPage: React.FC<AuthProps> = ({ onSuccess, onSwitch, onGoHome, language }) => {
  const t = translations[language];
  return (
    <AuthLayout giraffeText={t.authGiraffeLogin} language={language} variant="standard">
      <div className="w-full">
        {/* Tabs */}
        <div className="flex bg-white/60 p-2 rounded-[32px] mb-8 border border-[#F3E5D8] shadow-inner">
          <button className="flex-1 py-4 bg-orange-500 text-white rounded-[26px] font-black shadow-lg flex items-center justify-center gap-2 transform transition-transform active:scale-95">
            🔑 {t.login}
          </button>
          <button onClick={onSwitch} className="flex-1 py-4 text-[#A69384] font-bold flex items-center justify-center gap-2 hover:text-orange-500 transition-colors">
            ✨ {t.register}
          </button>
        </div>

        {/* Card */}
        <div className="bg-white rounded-[44px] p-8 md:p-12 shadow-2xl shadow-orange-200/20 border border-[#F3E5D8] space-y-8">
          <div className="space-y-6">
            <label className="block">
              <span className="text-[#4A3121] font-extrabold mb-2 flex items-center gap-2 ml-3 text-xs uppercase tracking-[0.15em]">📧 {t.email}</span>
              <input 
                type="email" 
                placeholder="email@example.com"
                className="w-full px-7 py-5 bg-[#FFFBF5] border-2 border-[#F3E5D8] rounded-[24px] outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-50 transition-all font-bold text-[#4A3121]"
              />
            </label>
            <div className="block">
              <label>
                <span className="text-[#4A3121] font-extrabold mb-2 flex items-center gap-2 ml-3 text-xs uppercase tracking-[0.15em]">🔒 {t.password}</span>
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full px-7 py-5 bg-[#FFFBF5] border-2 border-[#F3E5D8] rounded-[24px] outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-50 transition-all font-bold text-[#4A3121]"
                />
              </label>
              <div className="mt-3 ml-3">
                <button className="text-sm font-bold text-[#A69384] hover:text-orange-600 transition-colors">
                  {t.forgotPassword}
                </button>
              </div>
            </div>
          </div>

          <button 
            onClick={onSuccess}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-6 rounded-[28px] text-2xl font-black shadow-xl shadow-orange-200 transition-all active:scale-95 hover:-translate-y-1 flex items-center justify-center gap-3"
          >
            🚀 {t.login}
          </button>
          
          <button onClick={onGoHome} className="w-full flex items-center justify-center gap-2 text-[#A69384] font-bold hover:text-orange-600 transition-colors py-2">
            <ArrowLeft className="w-4 h-4" /> {t.backToStart}
          </button>
        </div>
      </div>
    </AuthLayout>
  );
};

export const RegisterPage: React.FC<AuthProps> = ({ onSuccess, onSwitch, onGoHome, language }) => {
  const t = translations[language];
  return (
    <AuthLayout giraffeText={t.authGiraffeReg} language={language} variant="explorer">
      <div className="w-full text-center">
        <h1 className="text-3xl md:text-4xl font-black text-[#4A3121] mb-2 leading-tight">
          {t.trialTitle}
        </h1>
        <p className="text-[#6B5A4E] font-bold mb-10 text-lg opacity-80">{t.trialSub}</p>

        <div className="bg-white rounded-[44px] p-8 md:p-12 shadow-2xl border border-[#F3E5D8] space-y-8 text-left">
          <div className="space-y-5">
            <label className="block">
              <span className="text-[#4A3121] font-extrabold mb-2 block ml-3 text-xs uppercase tracking-[0.15em]">{t.fullName}</span>
              <input 
                type="text" 
                placeholder="Jan Jansen"
                className="w-full px-7 py-5 bg-white border-2 border-gray-100 rounded-[24px] outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-50 transition-all font-semibold"
              />
            </label>
            <label className="block">
              <span className="text-[#4A3121] font-extrabold mb-2 block ml-3 text-xs uppercase tracking-[0.15em]">{t.email}</span>
              <input 
                type="email" 
                placeholder="email@example.com"
                className="w-full px-7 py-5 bg-white border-2 border-gray-100 rounded-[24px] outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-50 transition-all font-semibold"
              />
            </label>
            <label className="block">
              <span className="text-[#4A3121] font-extrabold mb-2 block ml-3 text-xs uppercase tracking-[0.15em]">{t.password}</span>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full px-7 py-5 bg-white border-2 border-gray-100 rounded-[24px] outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-50 transition-all font-semibold"
              />
            </label>
          </div>

          <div className="bg-[#FFF9EE] p-6 rounded-[28px] border-2 border-[#FFEDC2] flex gap-4 text-sm shadow-sm">
            <span className="text-2xl mt-1">💳</span>
            <div className="text-[#84632F] font-bold leading-relaxed">
              {t.trialInfo}
            </div>
          </div>

          <button 
            onClick={onSuccess}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-6 rounded-[28px] text-2xl font-black shadow-xl transition-all active:scale-95 hover:-translate-y-1"
          >
            {t.createAccount}
          </button>

          <div className="text-center font-bold text-[#6B5A4E] pt-2">
            {t.alreadyAccount} <button onClick={onSwitch} className="text-orange-600 hover:underline font-black">{t.logInHere}</button>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
};

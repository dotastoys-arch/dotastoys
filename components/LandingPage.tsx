
import React from 'react';
import { BookOpen, ShieldCheck, Zap, ArrowRight, Heart } from 'lucide-react';
import { translations } from '../translations';
import { Language } from '../types';
import DotasCharacter from './DotasCharacter';

interface LandingPageProps {
  onStartTrial: () => void;
  language: Language;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStartTrial, language }) => {
  const t = translations[language];

  const getPlans = () => [
    { 
      title: t.plans.trial.title, 
      price: "€0", 
      period: t.plans.trial.period, 
      features: [t.plans.features.singleProfile, t.plans.features.daily, t.plans.features.basic], 
      type: 'trial',
      dotas: <DotasCharacter variant="checklist" mood="thinking" className="mb-4" />
    },
    { 
      title: t.plans.plus.title, 
      price: "€6,95", 
      period: t.plans.plus.period, 
      features: [t.plans.features.singleProfile, t.plans.features.full, t.plans.features.weekly, t.plans.features.advanced], 
      type: 'popular',
      dotas: <DotasCharacter variant="explorer" mood="happy" className="mb-4" />
    },
    { 
      title: t.plans.family.title, 
      price: "€9,95", 
      period: t.plans.family.period, 
      features: [t.plans.features.multiProfile, t.plans.features.multi, t.plans.features.custom, t.plans.features.dash], 
      type: 'family',
      dotas: <DotasCharacter variant="mission" mood="excited" className="mb-4" />
    }
  ];

  return (
    <div className="bg-[#FFFBF5] overflow-x-hidden font-sans">
      {/* Hero Section */}
      <section className="relative pt-12 pb-24 md:pt-24 md:pb-40 px-6 overflow-hidden">
        {/* Peeking Dotas Explorer */}
        <div className="absolute top-10 -left-10 md:left-10 z-0 opacity-20 md:opacity-100 rotate-12 scale-150 md:scale-110">
           <DotasCharacter variant="explorer" mood="wink" speechBubble="Gaan we op avontuur?" />
        </div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 relative z-10">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 px-4 py-2 rounded-full font-bold text-sm mb-6 shadow-sm border border-orange-200">
              <Heart className="w-4 h-4 fill-current" /> {t.aiBadge}
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-[#4A3121] leading-[1.1] mb-8 font-heading">
              {t.heroTitle} <span className="text-orange-500">{t.heroMagic}</span>
            </h1>
            
            <p className="text-xl text-[#6B5A4E] mb-10 leading-relaxed max-w-xl mx-auto md:mx-0 font-bold opacity-90">
              {t.heroSubtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button 
                onClick={() => document.getElementById('prijzen')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-3xl text-2xl font-black shadow-2xl shadow-orange-100 transition-all transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-2"
              >
                {t.viewPricing} <ArrowRight className="w-6 h-6" />
              </button>
            </div>
          </div>
          
          <div className="flex-1 relative">
            <div className="absolute -inset-10 bg-orange-100 rounded-full blur-[100px] opacity-30 animate-pulse"></div>
            <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=1000&auto=format&fit=crop" 
                  alt="Learning kid" 
                  className="w-full h-auto rounded-[60px] shadow-2xl rotate-3 border-8 border-white"
                />
                <div className="absolute -bottom-10 -right-10 scale-90 md:scale-125">
                   <DotasCharacter variant="mission" mood="excited" speechBubble="Echt gaaf!" />
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hoe werkt het Section */}
      <section id="hoe-werkt-het" className="py-24 bg-white/50 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-[#4A3121] mb-4 font-heading">{t.howItWorks}</h2>
            <p className="text-[#6B5A4E] font-bold">Dotas legt het uit in 3 kleine stapjes!</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: <BookOpen className="w-10 h-10 text-orange-500" />,
                title: t.step1Title,
                text: t.step1Text,
                mood: 'thinking' as const,
                variant: 'checklist' as const
              },
              {
                icon: <Zap className="w-10 h-10 text-blue-500" />,
                title: t.step2Title,
                text: t.step2Text,
                mood: 'happy' as const,
                variant: 'standard' as const
              },
              {
                icon: <ShieldCheck className="w-10 h-10 text-green-500" />,
                title: t.step3Title,
                text: t.step3Text,
                mood: 'proud' as const,
                variant: 'mission' as const
              }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-10 rounded-[40px] shadow-sm border border-[#F3E5D8] transition-all hover:-translate-y-2 relative">
                <div className="bg-[#FFFBF5] w-20 h-20 rounded-3xl flex items-center justify-center mb-8 border border-[#F3E5D8]">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-black mb-4 text-[#4A3121] font-heading">{feature.title}</h3>
                <p className="text-[#6B5A4E] leading-relaxed font-bold opacity-80 mb-6">{feature.text}</p>
                <div className="flex justify-end opacity-60 hover:opacity-100 transition-opacity">
                   <DotasCharacter variant={feature.variant} mood={feature.mood} className="scale-75" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="prijzen" className="py-24 px-6 bg-[#FFFBF5]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-[#4A3121] mb-4 font-heading">{t.pricing}</h2>
            <div className="bg-orange-100 text-orange-700 inline-block px-6 py-2 rounded-full font-black text-sm border-2 border-orange-200">
                LIDMAATSCHAP VOOR ELK GEZIN 🦒
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-stretch">
            {getPlans().map((plan, i) => (
              <div key={i} className={`bg-white rounded-[40px] p-10 flex flex-col transition-all border relative overflow-hidden ${plan.type === 'popular' ? 'shadow-2xl border-orange-400 lg:scale-105 z-10' : 'shadow-sm border-[#F3E5D8]'}`}>
                {plan.type === 'popular' && (
                  <div className="absolute top-6 right-6 bg-orange-100 text-orange-700 px-4 py-1.5 rounded-full text-sm font-black uppercase tracking-wider">POPULAIR</div>
                )}
                <div className="mb-8">
                  <div className="flex justify-center -mt-4 mb-4">
                    {plan.dotas}
                  </div>
                  <h3 className="text-xl font-black text-[#4A3121] mb-2 font-heading tracking-tight">{plan.title}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-black text-[#4A3121] font-heading tracking-tighter">{plan.price}</span>
                  </div>
                  <p className="text-[#6B5A4E] font-black mt-1 text-sm opacity-60 uppercase">{plan.period}</p>
                </div>
                <ul className="space-y-4 mb-12 flex-grow">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-orange-500 mt-1.5 shrink-0"></span>
                      <span className="text-[#6B5A4E] font-extrabold text-sm leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={onStartTrial}
                  className={`w-full py-5 rounded-3xl text-xl font-black transition-all active:scale-95 ${plan.type === 'popular' ? 'bg-orange-500 text-white shadow-lg shadow-orange-100 hover:bg-orange-600' : 'border-2 border-[#F3E5D8] text-[#4A3121] hover:bg-gray-50'}`}
                >
                  {t.startNow}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 px-6 bg-white relative">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-[#4A3121] mb-4 font-heading">{t.faq}</h2>
          </div>

          <div className="space-y-6">
            {t.faqs.map((item, i) => (
              <div key={i} className="bg-[#FFFBF5] p-8 rounded-[32px] border border-[#F3E5D8] relative group">
                <h4 className="text-lg font-black text-[#4A3121] mb-2 font-heading tracking-tight">{item.q}</h4>
                <p className="text-[#6B5A4E] leading-relaxed font-bold opacity-80">{item.a}</p>
                <div className="absolute -right-16 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
                   <DotasCharacter variant="standard" mood="thinking" className="scale-50" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-[#F3E5D8] text-center text-[#A69384] font-black uppercase tracking-widest text-xs">
        <p>© 2024 Dotas Toys - {t.footerNote}</p>
      </footer>
    </div>
  );
};

export default LandingPage;

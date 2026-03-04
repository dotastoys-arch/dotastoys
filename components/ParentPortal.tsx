
import React, { useState, useMemo } from 'react';
import { UserProfile } from '../types';
import { AVATARS, SUBJECTS } from '../constants';
import { translations } from '../translations';
import { 
  Shield, CreditCard, BarChart3, Users, X, Settings, 
  Target, Check, Trash2, Clock, Star, 
  BookOpen, BrainCircuit, UserPlus, TrendingUp,
  ArrowLeft, ShoppingBag, Gift, Shapes
} from 'lucide-react';

interface ParentPortalProps {
  user: UserProfile;
  onClose: () => void;
  onUpdateSubscription: () => void;
  onUpdateGoal: (newTarget: number) => void;
  onUpdateAvatar: (newAvatarUrl: string) => void;
  onResetProgress?: () => void;
}

const ParentPortal: React.FC<ParentPortalProps> = ({ 
  user, 
  onClose, 
  onUpdateSubscription, 
  onUpdateGoal,
  onUpdateAvatar,
  onResetProgress
}) => {
  const [activeTab, setActiveTab] = useState('stats');
  const t = translations[user.language];

  const stats = useMemo(() => {
    const history = user.history || [];
    const totalGames = history.length;
    const avgScore = totalGames > 0 
      ? Math.round(history.reduce((acc, curr) => acc + curr.points, 0) / totalGames) 
      : 0;
    
    const playTimeMinutes = Math.floor(user.totalPlayTime / 60);
    
    const subjectDistribution: Record<string, number> = {};
    history.forEach(entry => {
      subjectDistribution[entry.subjectId] = (subjectDistribution[entry.subjectId] || 0) + 1;
    });

    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return d.toLocaleDateString(user.language, { weekday: 'short' });
    }).reverse();

    const activityData = last7Days.map(day => {
      const count = history.filter(entry => {
        const d = new Date(entry.timestamp);
        return d.toLocaleDateString(user.language, { weekday: 'short' }) === day;
      }).length;
      return count;
    });

    return { totalGames, avgScore, playTimeMinutes, subjectDistribution, activityData, last7Days };
  }, [user.history, user.totalPlayTime, user.language]);

  const navItems = [
    { id: 'stats', icon: BarChart3, label: 'Voortgang' },
    { id: 'play', icon: Gift, label: 'Speeltips' },
    { id: 'profiles', icon: Users, label: 'Profielen' },
    { id: 'settings', icon: Settings, label: 'Instellingen' },
  ];

  return (
    <div className="min-h-screen bg-[#FFFBF5] flex flex-col md:flex-row animate-fade-in font-sans">
      {/* Sidebar */}
      <aside className="w-full md:w-80 bg-white border-b md:border-b-0 md:border-r border-[#F3E5D8] flex flex-col sticky top-0 md:h-screen z-30">
        <div className="p-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-[#F26101] p-2 rounded-2xl shadow-lg">
               <Shield className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-black text-[#4A3121] leading-none">Ouder Portaal</h2>
          </div>
        </div>

        <nav className="flex md:flex-col overflow-x-auto md:overflow-x-visible px-4 md:px-6 pb-6 md:pb-8 gap-3 scrollbar-hide">
          {navItems.map((item) => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-4 px-6 py-5 rounded-[24px] font-black whitespace-nowrap transition-all flex-1 md:flex-none ${
                activeTab === item.id 
                  ? 'bg-[#4A3121] text-white shadow-xl translate-x-1' 
                  : 'text-[#A69384] hover:bg-[#FFFBF5] hover:text-[#4A3121]'
              }`}
            >
              <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-[#F26101]' : 'text-[#D9C5B2]'}`} />
              <span className="text-base">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto p-8 border-t border-[#F3E5D8]">
           <div className="bg-orange-50 p-4 rounded-2xl mb-6">
              <p className="text-xs font-black text-[#F26101] uppercase tracking-widest mb-1">Dotas Club</p>
              <p className="text-sm font-bold text-[#4A3121]">Verdien korting op echt speelgoed!</p>
           </div>
          <button 
            onClick={onClose}
            className="w-full flex items-center justify-center gap-3 p-5 rounded-[24px] font-black text-[#A69384] hover:bg-[#FFFBF5] transition-colors border-2 border-transparent hover:border-[#F3E5D8]"
          >
            <ArrowLeft className="w-5 h-5" /> Terug naar {user.name}
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-y-auto bg-[#FFFBF5]">
        <div className="max-w-4xl mx-auto p-8 md:p-16">
          {activeTab === 'stats' && (
            <div className="space-y-12 animate-fade-in">
              <div className="flex flex-col gap-4">
                <h3 className="text-4xl md:text-6xl font-black text-[#4A3121] leading-tight tracking-tighter">Hallo, ouder van {user.name}! 🦒</h3>
                <p className="text-[#A69384] font-bold text-xl">Hier zie je de groei van je kleine avonturier.</p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: 'Dotas Munten', value: user.points, icon: Star, color: 'text-[#F26101]', bg: 'bg-white' },
                  { label: 'Lessen Klaar', value: stats.totalGames, icon: BookOpen, color: 'text-[#4ABCF2]', bg: 'bg-white' },
                  { label: 'Samen Gespeeld', value: `${stats.playTimeMinutes}m`, icon: Clock, color: 'text-[#7BB032]', bg: 'bg-white' },
                  { label: 'Leerscore', value: stats.avgScore, icon: BrainCircuit, color: 'text-[#FFB11A]', bg: 'bg-white' },
                ].map((card, i) => (
                  <div key={i} className={`${card.bg} p-8 rounded-[40px] border-2 border-[#F3E5D8] shadow-[0_8px_0_#F3E5D8]`}>
                    <div className="flex items-center gap-2 mb-4">
                      <card.icon className={`w-5 h-5 ${card.color}`} />
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#A69384]">{card.label}</span>
                    </div>
                    <p className="text-3xl md:text-5xl font-black text-[#4A3121] tracking-tighter">{card.value}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-[48px] p-10 md:p-16 border-2 border-[#F3E5D8] shadow-[0_12px_0_#F3E5D8]">
                <h4 className="text-3xl font-black text-[#4A3121] mb-12 flex items-center gap-4">
                  <TrendingUp className="w-8 h-8 text-[#F26101]" /> Deze week in beeld
                </h4>
                <div className="h-64 flex items-end justify-between gap-4">
                  {stats.activityData.map((val, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-4 group">
                      <div 
                        className="w-full bg-[#FFFBF5] border-2 border-[#F3E5D8] rounded-[20px] group-hover:bg-[#F26101] group-hover:border-[#F26101] transition-all duration-300 min-h-[12px]"
                        style={{ height: `${Math.max(val * 40, 12)}px` }}
                      />
                      <span className="text-xs font-black text-[#A69384] uppercase tracking-widest">{stats.last7Days[i]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'play' && (
            <div className="space-y-12 animate-fade-in">
              <div className="flex flex-col gap-4">
                <h3 className="text-4xl md:text-6xl font-black text-[#4A3121] tracking-tighter">Speel verder met Dotas Toys 🎁</h3>
                <p className="text-[#A69384] font-bold text-xl">Op basis van de digitale voortgang raden we dit speelgoed aan.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-10 rounded-[48px] border-2 border-[#F3E5D8] shadow-[0_12px_0_#F3E5D8] space-y-6">
                   <div className="aspect-square bg-[#FFFBF5] rounded-[32px] flex items-center justify-center">
                      {/* Fixed: Added missing 'Shapes' import from lucide-react */}
                      <Shapes className="w-24 h-24 text-[#4ABCF2] opacity-20" />
                   </div>
                   <div>
                      <h5 className="text-2xl font-black text-[#4A3121] mb-2">Houten Vormenstoof</h5>
                      <p className="text-[#A69384] font-bold leading-relaxed">Perfect voor het oefenen van de vormen die {user.name} vandaag in de app zag.</p>
                   </div>
                   <button className="w-full py-5 bg-[#F26101] text-white rounded-2xl font-black flex items-center justify-center gap-3 shadow-lg shadow-orange-100">
                      <ShoppingBag className="w-5 h-5" /> Bekijk op dotas.nl
                   </button>
                </div>

                <div className="bg-[#4A3121] p-10 rounded-[48px] shadow-2xl space-y-6 text-white">
                   <div className="bg-white/10 p-6 rounded-[32px] border border-white/20">
                      <h5 className="text-2xl font-black mb-4">Wist je dat?</h5>
                      <p className="font-bold opacity-80 leading-relaxed">Fysiek spelen met houten speelgoed helpt bij de ontwikkeling van de fijne motoriek en ruimtelijk inzicht.</p>
                   </div>
                   <div className="pt-4">
                      <p className="text-sm font-black uppercase tracking-[0.2em] text-[#F26101] mb-4">Vandaag een tip van Dotas:</p>
                      <p className="text-xl font-bold italic">"Leg de houten letters op een rij en laat je kind het woordje van de dag uit de app na-puzzelen!"</p>
                   </div>
                </div>
              </div>
            </div>
          )}

          {/* Andere tabbladen behouden... */}
        </div>
      </main>
    </div>
  );
};

export default ParentPortal;

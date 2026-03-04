
import React, { useState } from 'react';
import { Challenge } from '../types';
import { CHALLENGES } from '../constants';
import { Trophy, Info, Star, Compass } from 'lucide-react';

interface ChallengeListProps {
  onComplete: (points: number) => void;
  language: string;
}

const ChallengeList: React.FC<ChallengeListProps> = ({ onComplete, language }) => {
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);

  const getCategoryColor = (cat: Challenge['category']) => {
    switch (cat) {
      case 'math': return 'bg-blue-100 text-blue-600 border-blue-200';
      case 'language': return 'bg-orange-100 text-orange-600 border-orange-200';
      case 'logic': return 'bg-green-100 text-green-600 border-green-200';
      default: return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-gray-800 mb-1 flex items-center gap-3">
             <Compass className="w-8 h-8 text-orange-500" /> Dotas Safari Uitdagingen
          </h2>
          <p className="text-gray-500 font-bold">Voltooi kleine missies en verdien Dotas Munten!</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {CHALLENGES.map((challenge) => (
          <button
            key={challenge.id}
            onClick={() => setSelectedChallenge(challenge)}
            className="group relative bg-white rounded-[40px] p-8 border-2 border-transparent hover:border-orange-400 shadow-sm hover:shadow-xl transition-all text-left overflow-hidden flex flex-col active:scale-95"
          >
            <div className={`absolute top-0 right-0 p-6 opacity-10 group-hover:scale-125 transition-transform text-6xl`}>
              {challenge.icon}
            </div>
            
            <div className="mb-4 flex items-center justify-between">
              <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border-2 ${getCategoryColor(challenge.category)}`}>
                {challenge.category === 'math' ? 'Rekenen' : challenge.category === 'language' ? 'Taal' : 'Logica'}
              </span>
              <div className="flex items-center gap-1 bg-yellow-50 px-3 py-1 rounded-full border border-yellow-200">
                <Trophy className="w-3 h-3 text-yellow-600 fill-current" />
                <span className="text-xs font-black text-yellow-700">+{challenge.reward}</span>
              </div>
            </div>

            <h3 className="text-xl font-black text-gray-800 mb-2">{challenge.name}</h3>
            <p className="text-gray-500 font-bold text-sm leading-relaxed line-clamp-2">
              {challenge.story}
            </p>

            <div className="mt-6 flex items-center gap-2 text-orange-500 font-black text-xs uppercase tracking-wider group-hover:translate-x-1 transition-transform">
              Start Safari <Compass className="w-4 h-4" />
            </div>
          </button>
        ))}
      </div>

      {/* Challenge Detail Modal */}
      {selectedChallenge && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md" onClick={() => setSelectedChallenge(null)}></div>
          <div className="bg-white w-full max-w-2xl rounded-[60px] shadow-2xl relative z-10 overflow-hidden border-[12px] border-orange-50 animate-bounce-in">
            
            <div className="bg-orange-500 p-12 text-center relative overflow-hidden">
               <div className="absolute top-0 right-0 p-10 opacity-20 text-9xl rotate-12">{selectedChallenge.icon}</div>
               <div className="relative z-10">
                  <div className="text-7xl mb-6">{selectedChallenge.icon}</div>
                  <h3 className="text-4xl font-black text-white mb-2">{selectedChallenge.name}</h3>
                  <div className="inline-flex items-center gap-2 bg-white/20 px-6 py-2 rounded-full text-white font-black text-sm border border-white/30">
                     <Trophy className="w-4 h-4" /> Verdien {selectedChallenge.reward} Dotas Munten
                  </div>
               </div>
            </div>

            <div className="p-10 md:p-14 space-y-10">
              <div className="bg-[#FFFBF5] p-8 rounded-[40px] border-2 border-orange-100">
                <p className="text-2xl font-black text-[#4A3121] leading-relaxed italic mb-4">
                  "{selectedChallenge.story}"
                </p>
                <div className="h-1 w-20 bg-orange-200 rounded-full"></div>
              </div>

              <div className="space-y-4">
                 <h4 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">De Opdracht</h4>
                 <p className="text-xl font-bold text-gray-700 leading-relaxed">
                   {selectedChallenge.task}
                 </p>
              </div>

              <div className="bg-blue-50 p-8 rounded-[40px] border-2 border-blue-100 flex gap-6 items-start">
                 <div className="bg-white p-3 rounded-2xl shadow-sm shadow-blue-100 shrink-0">
                    <Info className="w-6 h-6 text-blue-500" />
                 </div>
                 <div>
                    <h5 className="font-black text-blue-900 text-sm uppercase tracking-wider mb-2">Fysieke Tip voor Ouders</h5>
                    <p className="text-blue-800/70 font-bold leading-relaxed">
                      {selectedChallenge.physicalTip}
                    </p>
                 </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                 <button 
                  onClick={() => { onComplete(selectedChallenge.reward); setSelectedChallenge(null); }}
                  className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-6 rounded-[32px] text-2xl font-black shadow-2xl shadow-orange-100 transition-all active:scale-95"
                 >
                   Voltooid! 🏆
                 </button>
                 <button 
                  onClick={() => setSelectedChallenge(null)}
                  className="px-10 py-6 text-gray-400 font-black hover:text-gray-600 transition-colors"
                 >
                   Nog even niet
                 </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChallengeList;

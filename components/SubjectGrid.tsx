
import React from 'react';
import { SUBJECTS } from '../constants';
import { CheckCircle2 } from 'lucide-react';
import { translations } from '../translations';
import { Language } from '../types';

interface SubjectGridProps {
  onSelect: (subjectId: string) => void;
  completedIds?: string[];
  language: Language;
}

const SubjectGrid: React.FC<SubjectGridProps> = ({ onSelect, completedIds = [], language }) => {
  const t = translations[language];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {SUBJECTS.map((subject) => {
        const isCompleted = completedIds.includes(subject.id);
        const translatedSubject = (t.subjects as any)[subject.id] || { name: subject.name, desc: subject.description };
        
        return (
          <button
            key={subject.id}
            onClick={() => onSelect(subject.id)}
            className={`group ${subject.color} ${subject.hoverColor} p-10 rounded-[44px] shadow-lg transform transition-all hover:-translate-y-2 hover:shadow-2xl text-left relative overflow-hidden active:scale-[0.98] border-4 border-white`}
          >
            {isCompleted && (
              <div className="absolute top-8 left-8 z-10 bg-white rounded-full p-1.5 shadow-md animate-bounce border-2 border-green-100">
                <CheckCircle2 className="w-7 h-7 text-green-500" />
              </div>
            )}
            
            <div className="absolute top-0 right-0 p-4 opacity-10">
              {subject.icon}
            </div>
            <div className="bg-white/20 p-5 rounded-3xl w-fit mb-8 shadow-inner">
              {subject.icon}
            </div>
            <h3 className="text-3xl font-black text-white mb-3 font-kids tracking-tight">{translatedSubject.name}</h3>
            <p className="text-white/90 font-bold leading-relaxed">{translatedSubject.desc}</p>
            
            <div className="mt-10 flex justify-end">
              <div className={`px-8 py-3 rounded-full font-black text-sm transition-all shadow-md ${
                isCompleted 
                  ? 'bg-green-500 text-white' 
                  : 'bg-white text-gray-800 group-hover:bg-yellow-400 group-hover:text-white'
              }`}>
                {isCompleted ? t.playAgain : t.startNow}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default SubjectGrid;

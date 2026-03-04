
import React from 'react';
import { LOGO_URL, DOTAS_MISSION, DOTAS_CHECKLIST, DOTAS_EXPLORER } from '../constants';

export type DotasVariant = 'standard' | 'mission' | 'checklist' | 'explorer';
export type DotasMood = 'happy' | 'thinking' | 'excited' | 'wink' | 'neutral' | 'proud';

interface DotasCharacterProps {
  variant?: DotasVariant;
  mood?: DotasMood; // Moods still add emojis/animations on top of variants
  speechBubble?: string;
  className?: string;
  flip?: boolean;
}

const DotasCharacter: React.FC<DotasCharacterProps> = ({ 
  variant = 'standard',
  mood = 'happy', 
  speechBubble, 
  className = "",
  flip = false
}) => {
  
  const getImageUrl = () => {
    switch (variant) {
      case 'mission': return DOTAS_MISSION;
      case 'checklist': return DOTAS_CHECKLIST;
      case 'explorer': return DOTAS_EXPLORER;
      default: return LOGO_URL;
    }
  };

  const getMoodOverlay = () => {
    switch (mood) {
      case 'thinking': return '🤔';
      case 'excited': return '🎉';
      case 'proud': return '🏆';
      case 'wink': return '😉';
      case 'happy': return '✨';
      default: return null;
    }
  };

  const getAnimationClass = () => {
    switch (mood) {
      case 'excited': return 'animate-bounce';
      case 'thinking': return 'animate-pulse';
      case 'happy': return 'waving';
      default: return 'hover:scale-110 transition-transform';
    }
  };

  return (
    <div className={`relative flex items-center gap-6 ${className} ${flip ? 'flex-row-reverse' : 'flex-row'}`}>
      <div className={`relative ${getAnimationClass()}`}>
        {/* Character Image Container */}
        <div className={`w-28 h-28 md:w-40 md:h-40 flex items-center justify-center relative`}>
          <img 
            src={getImageUrl()} 
            alt={`Dotas ${variant}`} 
            className={`w-full h-full object-contain drop-shadow-2xl ${flip ? '-scale-x-100' : ''}`}
            onError={(e) => {
              // Fallback to standard if others fail
              if (e.currentTarget.src !== LOGO_URL) {
                e.currentTarget.src = LOGO_URL;
              } else {
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.innerHTML = '<span class="text-6xl">🦒</span>';
              }
            }}
          />
          
          {/* Mood Indicator Overlay */}
          {getMoodOverlay() && (
            <div className={`absolute -top-1 ${flip ? '-left-1' : '-right-1'} bg-white w-9 h-9 rounded-full shadow-lg border-2 border-orange-100 flex items-center justify-center text-lg animate-bounce-in z-10`}>
              {getMoodOverlay()}
            </div>
          )}
        </div>
      </div>

      {speechBubble && (
        <div className={`relative max-w-[240px] bg-white p-5 rounded-[30px] shadow-2xl border-2 border-orange-100 text-[#4A3121] font-extrabold text-sm md:text-base leading-snug bounce-in z-20`}>
          {speechBubble}
          {/* Bubble Tail */}
          <div className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white border-l-2 border-t-2 border-orange-100 rotate-45 ${flip ? '-right-2.5 border-l-0 border-r-2' : '-left-2.5'}`}></div>
        </div>
      )}

      <style>{`
        .animate-bounce-in {
          animation: bounceIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        @keyframes bounceIn {
          0% { transform: scale(0); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .waving {
          animation: waving 4s ease-in-out infinite;
          transform-origin: bottom center;
        }
        @keyframes waving {
          0%, 100% { transform: rotate(-1deg) translateY(0); }
          50% { transform: rotate(2deg) translateY(-3px); }
        }
      `}</style>
    </div>
  );
};

export default DotasCharacter;

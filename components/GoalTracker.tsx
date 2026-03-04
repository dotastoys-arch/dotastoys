
import React from 'react';
import { Target, Zap } from 'lucide-react';

interface GoalTrackerProps {
  progress: number;
  target: number;
}

const GoalTracker: React.FC<GoalTrackerProps> = ({ progress, target }) => {
  const percentage = Math.min(Math.round((progress / target) * 100), 100);
  const isMet = progress >= target;

  return (
    <div className="bg-white rounded-3xl p-4 shadow-sm border border-blue-100 flex items-center gap-4">
      <div className="relative w-16 h-16 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="32"
            cy="32"
            r="28"
            stroke="currentColor"
            strokeWidth="6"
            fill="transparent"
            className="text-gray-100"
          />
          <circle
            cx="32"
            cy="32"
            r="28"
            stroke="currentColor"
            strokeWidth="6"
            fill="transparent"
            strokeDasharray={175.9}
            strokeDashoffset={175.9 - (175.9 * percentage) / 100}
            strokeLinecap="round"
            className={`${isMet ? 'text-yellow-400' : 'text-blue-500'} transition-all duration-1000 ease-out`}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          {isMet ? (
            <Zap className="w-6 h-6 text-yellow-500 fill-current" />
          ) : (
            <span className="text-xs font-bold text-blue-700">{percentage}%</span>
          )}
        </div>
      </div>
      <div>
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Dagdoel</p>
        <p className="font-bold text-gray-800">
          <span className={isMet ? 'text-yellow-600' : 'text-blue-600'}>{progress}</span>
          <span className="text-gray-400"> / {target} pnt</span>
        </p>
      </div>
    </div>
  );
};

export default GoalTracker;

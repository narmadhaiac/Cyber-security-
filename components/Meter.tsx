import React from 'react';

interface MeterProps {
  score: number; // 0-4
  strength: string;
}

export const Meter: React.FC<MeterProps> = ({ score, strength }) => {
  // Determine color based on score
  const getColor = () => {
    switch (score) {
      case 0:
      case 1:
        return 'bg-rose-500';
      case 2:
        return 'bg-yellow-500';
      case 3:
        return 'bg-emerald-500';
      case 4:
        return 'bg-indigo-500';
      default:
        return 'bg-slate-700';
    }
  };

  return (
    <div className="w-full space-y-2">
      <div className="flex justify-between items-center text-sm font-medium">
        <span className="text-slate-400">Strength Rating</span>
        <span className={`${score < 2 ? 'text-rose-400' : score === 2 ? 'text-yellow-400' : 'text-emerald-400'} uppercase tracking-wider`}>
          {strength}
        </span>
      </div>
      <div className="flex gap-2 h-2 w-full">
        {[0, 1, 2, 3].map((segment) => (
          <div
            key={segment}
            className={`flex-1 rounded-full transition-colors duration-300 ${
              score > segment ? getColor() : 'bg-slate-800'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
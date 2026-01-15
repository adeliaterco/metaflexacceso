import React from 'react';
import { Flame } from 'lucide-react';

interface StreakCardProps {
  streak: number;
  message: string;
}

export function StreakCard({ streak, message }: StreakCardProps) {
  return (
    <div className="card-fire p-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
      
      <div className="relative flex items-center gap-4">
        <div className="text-5xl animate-fire-pulse">🔥</div>
        <div>
          <div className="text-4xl font-black">
            {streak} <span className="text-lg font-medium opacity-80">días</span>
          </div>
          <p className="text-white/80 text-sm mt-1">{message}</p>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { Trophy } from 'lucide-react';
import { badges, getBadgeForStreak, getNextBadge } from '@/data/badges';
import { useMetaFlexContext } from '@/contexts/MetaFlexContext';
import { cn } from '@/lib/utils';

export function BadgesSection() {
  const { calculateStreak } = useMetaFlexContext();
  const streak = calculateStreak();
  const currentBadge = getBadgeForStreak(streak);
  const nextBadge = getNextBadge(streak);

  return (
    <div className="space-y-4">
      {/* Current Badge */}
      {currentBadge && (
        <div className="card-gold p-5 flex items-center gap-4">
          <div className="text-4xl">{currentBadge.icon}</div>
          <div>
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5" />
              <span className="font-bold text-lg">Badge Desbloqueado</span>
            </div>
            <p className="font-black text-xl">{currentBadge.name}</p>
          </div>
        </div>
      )}

      {/* Next Badge Progress */}
      {nextBadge && (
        <div className="card-elevated p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Próximo badge:</span>
            <span className="font-semibold">{nextBadge.icon} {nextBadge.name}</span>
          </div>
          <p className="text-sm text-primary font-medium mt-1">
            Faltan {nextBadge.days - streak} días
          </p>
        </div>
      )}

      {/* All Badges Gallery */}
      <div className="card-elevated p-4">
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-primary" />
          Galería de Badges
        </h3>
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-3">
          {badges.map((badge) => {
            const unlocked = streak >= badge.days;
            return (
              <div
                key={badge.id}
                className={cn(
                  'text-center p-2 rounded-xl transition-all',
                  unlocked ? 'badge-unlocked' : 'badge-locked'
                )}
              >
                <div className={cn(
                  'text-3xl mb-1',
                  unlocked ? 'animate-bounce-subtle' : ''
                )}>
                  {badge.icon}
                </div>
                <p className="text-xs font-medium leading-tight">{badge.days}d</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

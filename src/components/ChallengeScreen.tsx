import React, { useState, useEffect } from 'react';
import { useMetaFlexContext } from '@/contexts/MetaFlexContext';
import { CheckCircle2, Circle, Trophy, Flame, Play, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import confetti from 'canvas-confetti';

export function ChallengeScreen() {
  const { 
    challengeDays, 
    challengeStartDate, 
    startChallenge, 
    toggleChallengeDay, 
    getChallengeDay 
  } = useMetaFlexContext();
  
  const [justCompleted, setJustCompleted] = useState<number | null>(null);

  const currentDay = getChallengeDay();
  const completedCount = challengeDays.filter(d => d.completed).length;
  const progressPercent = (completedCount / 21) * 100;
  const isCompleted = completedCount === 21;

  const handleToggleMission = (day: number) => {
    const mission = challengeDays.find(d => d.day === day);
    if (!mission?.completed) {
      setJustCompleted(day);
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
      setTimeout(() => setJustCompleted(null), 1000);
    }
    toggleChallengeDay(day);
  };

  const handleStartChallenge = () => {
    startChallenge();
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  // Not started state
  if (!challengeStartDate) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="text-center py-8">
          <div className="text-7xl mb-4">🔥</div>
          <h1 className="text-3xl font-black text-foreground mb-2">
            Desafío 21 Días Turbo
          </h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            21 misiones progresivas para transformar tu cuerpo y mente. 
            ¿Estás listo para el reto?
          </p>
        </div>

        <div className="grid gap-4">
          <div className="bg-card rounded-2xl p-5 border border-border">
            <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
              <span className="text-xl">📅</span> Semana 1 - Fundamentos
            </h3>
            <p className="text-sm text-muted-foreground">
              Establecerás las bases: hidratación, registro de peso, caminatas y alimentación consciente.
            </p>
          </div>
          <div className="bg-card rounded-2xl p-5 border border-border">
            <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
              <span className="text-xl">⚡</span> Semana 2 - Intensidad
            </h3>
            <p className="text-sm text-muted-foreground">
              Subirás el nivel: más agua, ayuno intermitente, ejercicio y preparación de comidas.
            </p>
          </div>
          <div className="bg-card rounded-2xl p-5 border border-border">
            <h3 className="font-bold text-foreground mb-3 flex items-center gap-2">
              <span className="text-xl">🏆</span> Semana 3 - Máximo
            </h3>
            <p className="text-sm text-muted-foreground">
              El nivel máximo: combos de ejercicio, ayuno 16h, reflexión y celebración final.
            </p>
          </div>
        </div>

        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-4">
            🏅 Completa las 21 misiones para desbloquear el badge "Guerrero Turbo 21"
          </p>
          <Button 
            onClick={handleStartChallenge}
            className="btn-fire text-lg px-8 py-6 rounded-2xl"
          >
            <Play className="w-5 h-5 mr-2" />
            ¡Comenzar Desafío!
          </Button>
        </div>
      </div>
    );
  }

  // Completed state
  if (isCompleted) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="text-center py-8">
          <div className="text-7xl mb-4 animate-bounce">🏅</div>
          <h1 className="text-3xl font-black text-foreground mb-2">
            ¡DESAFÍO COMPLETADO!
          </h1>
          <p className="text-muted-foreground">
            Has completado las 21 misiones. ¡Eres un Guerrero Turbo!
          </p>
        </div>

        <div className="card-fire p-6 text-center">
          <div className="text-5xl mb-3">🏅</div>
          <h2 className="text-2xl font-bold text-white mb-1">Guerrero Turbo 21</h2>
          <p className="text-white/80 text-sm">Badge Desbloqueado</p>
        </div>

        <div className="bg-card rounded-2xl p-5 border border-border">
          <h3 className="font-bold text-foreground mb-4">Tu Progreso</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-3xl font-black text-primary">21</div>
              <div className="text-xs text-muted-foreground">Misiones</div>
            </div>
            <div>
              <div className="text-3xl font-black text-primary">3</div>
              <div className="text-xs text-muted-foreground">Semanas</div>
            </div>
            <div>
              <div className="text-3xl font-black text-primary">100%</div>
              <div className="text-xs text-muted-foreground">Completado</div>
            </div>
          </div>
        </div>

        <Button 
          onClick={handleStartChallenge}
          variant="outline"
          className="w-full py-6 rounded-2xl"
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          Reiniciar Desafío
        </Button>
      </div>
    );
  }

  // In progress state
  const weeks = [
    { name: 'Semana 1 - Fundamentos', days: challengeDays.slice(0, 7), emoji: '📅' },
    { name: 'Semana 2 - Intensidad', days: challengeDays.slice(7, 14), emoji: '⚡' },
    { name: 'Semana 3 - Máximo', days: challengeDays.slice(14, 21), emoji: '🏆' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Flame className="w-8 h-8 text-primary animate-fire-pulse" />
          <h1 className="text-2xl font-black text-foreground">
            Desafío 21 Días
          </h1>
        </div>
        <p className="text-muted-foreground">
          Día {currentDay} de 21
        </p>
      </div>

      {/* Progress Card */}
      <div className="bg-card rounded-2xl p-5 border border-border">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-foreground">Progreso Total</span>
          <span className="text-sm font-bold text-primary">{completedCount}/21</span>
        </div>
        <Progress value={progressPercent} className="h-3 mb-2" />
        <p className="text-xs text-muted-foreground text-center">
          {21 - completedCount} misiones restantes para el badge 🏅
        </p>
      </div>

      {/* Missions by Week */}
      {weeks.map((week, weekIndex) => (
        <div key={weekIndex} className="space-y-3">
          <h2 className="font-bold text-foreground flex items-center gap-2">
            <span className="text-xl">{week.emoji}</span>
            {week.name}
          </h2>
          <div className="space-y-2">
            {week.days.map((mission) => {
              const isToday = mission.day === currentDay;
              const isPast = mission.day < currentDay;
              const isFuture = mission.day > currentDay;
              const wasJustCompleted = justCompleted === mission.day;

              return (
                <button
                  key={mission.day}
                  onClick={() => handleToggleMission(mission.day)}
                  className={cn(
                    'w-full p-4 rounded-xl border text-left transition-all duration-300',
                    mission.completed && 'bg-primary/10 border-primary',
                    !mission.completed && isToday && 'bg-card border-primary border-2',
                    !mission.completed && !isToday && 'bg-card border-border',
                    wasJustCompleted && 'scale-105',
                    'hover:scale-[1.02] active:scale-[0.98]'
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5">
                      {mission.completed ? (
                        <CheckCircle2 className={cn(
                          'w-6 h-6 text-primary',
                          wasJustCompleted && 'animate-bounce'
                        )} />
                      ) : (
                        <Circle className={cn(
                          'w-6 h-6',
                          isToday ? 'text-primary' : 'text-muted-foreground'
                        )} />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{mission.icon}</span>
                        <span className={cn(
                          'font-semibold text-sm',
                          mission.completed ? 'text-primary' : 'text-foreground'
                        )}>
                          Día {mission.day}
                        </span>
                        {isToday && !mission.completed && (
                          <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                            HOY
                          </span>
                        )}
                      </div>
                      <h3 className={cn(
                        'font-medium mt-1',
                        mission.completed && 'line-through opacity-70'
                      )}>
                        {mission.title}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        {mission.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

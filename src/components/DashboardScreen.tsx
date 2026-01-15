import React from 'react';
import { Flame, Calendar, TrendingDown, Trophy, AlertCircle, Target, Dices, UtensilsCrossed, ShoppingCart, Ruler } from 'lucide-react';
import { useMetaFlexContext } from '@/contexts/MetaFlexContext';
import { WeightChart } from './WeightChart';
import { StreakCard } from './StreakCard';
import { BadgesSection } from './BadgesSection';
import { Progress } from '@/components/ui/progress';

interface DashboardScreenProps {
  onNavigate?: (tab: string) => void;
}

export function DashboardScreen({ onNavigate }: DashboardScreenProps) {
  const { user, weights, getDaysInProgram, getWeightStats, getTodayWeight, calculateStreak } = useMetaFlexContext();

  const days = getDaysInProgram();
  const progress = Math.min((days / 90) * 100, 100);
  const stats = getWeightStats();
  const todayWeight = getTodayWeight();
  const streak = calculateStreak();

  const motivationalMessages = [
    '¡No rompas tu racha!',
    '¡Vas imparable!',
    '¡Cada día cuenta!',
    '¡Eres más fuerte que ayer!',
    '¡Tu constancia da resultados!',
  ];
  const randomMessage = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];

  const quickActions = [
    { id: 'desafio', label: 'Desafío', icon: Target, emoji: '🔥', color: 'bg-orange-500/10 text-orange-600 border-orange-500/20' },
    { id: 'selector', label: '¿Qué Como?', icon: Dices, emoji: '🎰', color: 'bg-purple-500/10 text-purple-600 border-purple-500/20' },
    { id: 'recetas', label: 'Recetas', icon: UtensilsCrossed, emoji: '🍳', color: 'bg-green-500/10 text-green-600 border-green-500/20' },
    { id: 'compras', label: 'Compras', icon: ShoppingCart, emoji: '🛒', color: 'bg-blue-500/10 text-blue-600 border-blue-500/20' },
    { id: 'medidas', label: 'Medidas', icon: Ruler, emoji: '📏', color: 'bg-pink-500/10 text-pink-600 border-pink-500/20' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Flame className="w-8 h-8 text-primary animate-fire-pulse" />
            <h1 className="text-2xl font-black text-gradient-fire">MetaFlex</h1>
          </div>
          <h2 className="text-xl font-bold mt-2">¡Hola {user?.name.split(' ')[0]}! 👋</h2>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-5 gap-2">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              onClick={() => onNavigate?.(action.id)}
              className={`flex flex-col items-center gap-1 p-3 rounded-xl border transition-all active:scale-95 ${action.color}`}
            >
              <span className="text-xl">{action.emoji}</span>
              <span className="text-[10px] font-medium leading-tight text-center">{action.label}</span>
            </button>
          );
        })}
      </div>

      {/* Progress Bar */}
      <div className="card-elevated p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            <span className="font-semibold">Día {days} de 90</span>
          </div>
          <span className="text-sm text-muted-foreground">{Math.round(progress)}% completado</span>
        </div>
        <Progress value={progress} className="h-3" />
      </div>

      {/* Alert if no weight today */}
      {!todayWeight && days > 0 && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-4 flex items-center gap-3">
          <AlertCircle className="w-6 h-6 text-destructive flex-shrink-0" />
          <div>
            <p className="font-semibold text-destructive">¡No has registrado tu peso hoy!</p>
            <p className="text-sm text-muted-foreground">Usa el botón + para mantener tu racha</p>
          </div>
        </div>
      )}

      {/* Weight Chart */}
      <WeightChart />

      {/* Streak Card */}
      <StreakCard streak={streak} message={randomMessage} />

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-3">
        <div className="stat-card text-center">
          <div className="text-2xl font-black text-primary">
            {stats.weeklyChange > 0 ? '+' : ''}{stats.weeklyChange.toFixed(1)}
          </div>
          <p className="text-xs text-muted-foreground mt-1">kg esta semana</p>
        </div>
        <div className="stat-card text-center">
          <div className={`text-2xl font-black ${stats.totalChange <= 0 ? 'text-success' : 'text-destructive'}`}>
            {stats.totalChange > 0 ? '+' : ''}{stats.totalChange.toFixed(1)}
          </div>
          <p className="text-xs text-muted-foreground mt-1">kg en total</p>
        </div>
        <div className="stat-card text-center">
          <div className="text-2xl font-black text-primary">
            {user?.goalWeight || '-'}
          </div>
          <p className="text-xs text-muted-foreground mt-1">kg meta</p>
        </div>
      </div>

      {/* Badges Section */}
      <BadgesSection />
    </div>
  );
}

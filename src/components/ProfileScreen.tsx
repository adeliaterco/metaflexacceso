import React from 'react';
import { User, Trophy, LogOut, Scale, Target, Calendar, Flame, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useMetaFlexContext } from '@/contexts/MetaFlexContext';
import { badges, getBadgeForStreak } from '@/data/badges';

export function ProfileScreen() {
  const { user, logout, getDaysInProgram, calculateStreak, getWeightStats, weights } = useMetaFlexContext();
  const days = getDaysInProgram();
  const streak = calculateStreak();
  const stats = getWeightStats();
  const currentBadge = getBadgeForStreak(streak);
  const unlockedBadges = badges.filter(b => streak >= b.days);

  return (
    <div className="space-y-6 animate-fade-in">
      <h1 className="text-2xl font-black">Mi Perfil 👤</h1>

      {/* User Card */}
      <div className="card-elevated p-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold">{user?.name}</h2>
            <p className="text-muted-foreground">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="stat-card">
          <Calendar className="w-5 h-5 text-primary mb-2" />
          <p className="text-2xl font-black">{days}</p>
          <p className="text-xs text-muted-foreground">Días en programa</p>
        </div>
        <div className="stat-card">
          <Flame className="w-5 h-5 text-primary mb-2" />
          <p className="text-2xl font-black">{streak}</p>
          <p className="text-xs text-muted-foreground">Racha actual</p>
        </div>
        <div className="stat-card">
          <Scale className="w-5 h-5 text-primary mb-2" />
          <p className="text-2xl font-black">{weights.length}</p>
          <p className="text-xs text-muted-foreground">Registros de peso</p>
        </div>
        <div className="stat-card">
          <Target className="w-5 h-5 text-success mb-2" />
          <p className={`text-2xl font-black ${stats.totalChange <= 0 ? 'text-success' : ''}`}>
            {stats.totalChange > 0 ? '+' : ''}{stats.totalChange.toFixed(1)} kg
          </p>
          <p className="text-xs text-muted-foreground">Cambio total</p>
        </div>
      </div>

      {/* Badges */}
      <div className="card-elevated p-4">
        <h3 className="font-bold flex items-center gap-2 mb-4">
          <Trophy className="w-5 h-5 text-primary" />
          Mis Logros ({unlockedBadges.length}/{badges.length})
        </h3>
        <div className="flex flex-wrap gap-3">
          {unlockedBadges.length > 0 ? (
            unlockedBadges.map(badge => (
              <div key={badge.id} className="text-center">
                <div className="text-3xl">{badge.icon}</div>
                <p className="text-xs font-medium mt-1">{badge.name}</p>
              </div>
            ))
          ) : (
            <p className="text-muted-foreground text-sm">Registra peso por 7 días consecutivos para tu primer badge</p>
          )}
        </div>
      </div>

      {/* Weight Info */}
      <div className="card-elevated p-4 space-y-3">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Peso inicial</span>
          <span className="font-bold">{weights[0]?.weight || user?.currentWeight} kg</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Peso actual</span>
          <span className="font-bold">{user?.currentWeight} kg</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Peso meta</span>
          <span className="font-bold text-primary">{user?.goalWeight} kg</span>
        </div>
      </div>

      {/* Logout */}
      <Button variant="outline" className="w-full" onClick={logout}>
        <LogOut className="w-4 h-4 mr-2" /> Cerrar Sesión
      </Button>
    </div>
  );
}

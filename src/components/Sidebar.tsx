import React, { useState } from 'react';
import { Home, BarChart3, Plus, BookOpen, User, Calendar, Flame, ChevronLeft, ChevronRight, Target, Dices, ShoppingCart, Ruler } from 'lucide-react';
import { NavigationTab } from '@/types/metaflex';
import { cn } from '@/lib/utils';
import { CheckInModal } from './CheckInModal';
import { useMetaFlexContext } from '@/contexts/MetaFlexContext';

interface SidebarProps {
  activeTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const { user, getDaysInProgram, calculateStreak } = useMetaFlexContext();

  const mainTabs: { id: NavigationTab; label: string; icon: React.ElementType }[] = [
    { id: 'inicio', label: 'Inicio', icon: Home },
    { id: 'desafio', label: 'Desafío 21 Días', icon: Target },
    { id: 'selector', label: '¿Qué Como?', icon: Dices },
    { id: 'recetas', label: 'Recetas', icon: BookOpen },
    { id: 'compras', label: 'Lista Compras', icon: ShoppingCart },
    { id: 'medidas', label: 'Medidas', icon: Ruler },
    { id: 'estadisticas', label: 'Estadísticas', icon: BarChart3 },
    { id: 'perfil', label: 'Perfil', icon: User },
  ];

  const days = getDaysInProgram();
  const streak = calculateStreak();

  return (
    <>
      <aside className={cn(
        'hidden lg:flex fixed left-0 top-0 flex-col h-screen bg-card border-r border-border transition-all duration-300 no-print z-40',
        collapsed ? 'w-20' : 'w-64'
      )}>
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Flame className="w-6 h-6 text-primary animate-fire-pulse" />
            </div>
            {!collapsed && (
              <div>
                <h1 className="font-black text-xl text-gradient-fire">MetaFlex</h1>
              </div>
            )}
          </div>
        </div>

        {/* User Info */}
        {!collapsed && user && (
          <div className="p-4 border-b border-border">
            <p className="font-semibold text-foreground">¡Hola {user.name.split(' ')[0]}!</p>
            <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                Día {days}/90
              </span>
              <span className="flex items-center gap-1 text-primary">
                <Flame className="w-4 h-4" />
                {streak}
              </span>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1">
          {mainTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200',
                  isActive 
                    ? 'bg-primary text-primary-foreground' 
                    : 'hover:bg-accent text-foreground'
                )}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && <span className="font-medium">{tab.label}</span>}
              </button>
            );
          })}

          {/* Check-in Button */}
          <button
            onClick={() => setShowCheckIn(true)}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-all duration-200 mt-4"
          >
            <Plus className="w-5 h-5 flex-shrink-0" />
            {!collapsed && <span className="font-semibold">Registrar Peso</span>}
          </button>
        </nav>

        {/* Collapse Button */}
        <div className="p-3 border-t border-border">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl hover:bg-accent transition-all"
          >
            {collapsed ? (
              <ChevronRight className="w-5 h-5" />
            ) : (
              <>
                <ChevronLeft className="w-5 h-5" />
                <span className="text-sm text-muted-foreground">Colapsar</span>
              </>
            )}
          </button>
        </div>
      </aside>

      <CheckInModal open={showCheckIn} onClose={() => setShowCheckIn(false)} />
    </>
  );
}

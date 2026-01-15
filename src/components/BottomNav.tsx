import React, { useState } from 'react';
import { Home, Plus, Target, Dices, User } from 'lucide-react';
import { NavigationTab } from '@/types/metaflex';
import { cn } from '@/lib/utils';
import { CheckInModal } from './CheckInModal';

interface BottomNavProps {
  activeTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const [showCheckIn, setShowCheckIn] = useState(false);

  const tabs: { id: NavigationTab; label: string; icon: React.ElementType }[] = [
    { id: 'inicio', label: 'Inicio', icon: Home },
    { id: 'recetas', label: 'Recetas', icon: Dices },
    { id: 'checkin', label: 'Check-in', icon: Plus },
    { id: 'desafio', label: 'Desafío', icon: Target },
    { id: 'perfil', label: 'Perfil', icon: User },
  ];

  const handleTabClick = (tab: NavigationTab) => {
    if (tab === 'checkin') {
      setShowCheckIn(true);
    } else {
      onTabChange(tab);
    }
  };

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50 no-print lg:hidden">
        <div className="flex items-center justify-around h-16 px-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id && tab.id !== 'checkin';
            const isCheckIn = tab.id === 'checkin';

            if (isCheckIn) {
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className="btn-checkin -mt-6 shadow-fire"
                >
                  <Icon className="w-7 h-7" />
                </button>
              );
            }

            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={cn(
                  'nav-item flex-1 max-w-16',
                  isActive && 'nav-item-active'
                )}
              >
                <Icon className={cn('w-5 h-5', isActive && 'text-primary')} />
                <span className={cn(
                  'text-xs mt-1',
                  isActive ? 'text-primary font-medium' : 'text-muted-foreground'
                )}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <CheckInModal open={showCheckIn} onClose={() => setShowCheckIn(false)} />
    </>
  );
}

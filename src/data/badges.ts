import { Badge } from '@/types/metaflex';

export const badges: Badge[] = [
  {
    id: 'badge-7',
    name: 'Primera Semana',
    icon: '🌱',
    days: 7,
    description: 'Completaste tu primera semana registrando peso',
  },
  {
    id: 'badge-15',
    name: 'Quince Fuerte',
    icon: '🔥',
    days: 15,
    description: '15 días de compromiso total',
  },
  {
    id: 'badge-21',
    name: 'Hábito Formado',
    icon: '⭐',
    days: 21,
    description: '21 días - ¡Ya es un hábito!',
  },
  {
    id: 'badge-30',
    name: 'Un Mes Imparable',
    icon: '🏆',
    days: 30,
    description: 'Un mes completo de constancia',
  },
  {
    id: 'badge-45',
    name: 'Guerrero 45',
    icon: '💎',
    days: 45,
    description: '45 días de determinación pura',
  },
  {
    id: 'badge-60',
    name: 'Dos Meses Rey',
    icon: '👑',
    days: 60,
    description: 'Dos meses dominando tu progreso',
  },
  {
    id: 'badge-90',
    name: 'METAMORFOSIS TOTAL',
    icon: '🎖️',
    days: 90,
    description: '¡90 días! Transformación completa',
  },
];

export const getBadgeForStreak = (streak: number): Badge | undefined => {
  const sortedBadges = [...badges].sort((a, b) => b.days - a.days);
  return sortedBadges.find(badge => streak >= badge.days);
};

export const getNextBadge = (streak: number): Badge | undefined => {
  return badges.find(badge => badge.days > streak);
};

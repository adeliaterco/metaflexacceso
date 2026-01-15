export interface User {
  name: string;
  email: string;
  startDate: string;
  currentWeight: number;
  goalWeight: number;
  reminderTime: string;
  useKg: boolean;
  darkMode: boolean;
}

export interface WeightEntry {
  date: string;
  weight: number;
  time: string;
}

export interface MeasurementEntry {
  date: string;
  chest: number;
  waist: number;
  hips: number;
  arm: number;
  thigh: number;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  days: number;
  description: string;
  unlockedAt?: string;
}

export interface Recipe {
  id: string;
  name: string;
  category: 'desayuno' | 'almuerzo' | 'cena' | 'snack';
  time: number;
  calories: number;
  portions: number;
  ingredients: { item: string; amount: string; checked?: boolean }[];
  steps: string[];
  protein: number;
  carbs: number;
  fat: number;
  tips?: string;
  isFavorite?: boolean;
}

export interface ShoppingItem {
  id: string;
  name: string;
  category: 'proteinas' | 'vegetales' | 'frutas' | 'lacteos' | 'otros';
  checked: boolean;
  recipeId?: string;
}

export interface ChallengeDay {
  day: number;
  title: string;
  description: string;
  icon: string;
  completed: boolean;
  completedAt?: string;
}

export interface SelectedRecipe {
  recipeId: string;
  date: string;
  meal: 'desayuno' | 'almuerzo' | 'cena' | 'snack';
}

export type NavigationTab = 'inicio' | 'estadisticas' | 'checkin' | 'recetas' | 'perfil' | 'desafio' | 'selector' | 'compras' | 'medidas';

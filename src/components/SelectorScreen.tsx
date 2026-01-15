import React, { useState, useEffect } from 'react';
import { useMetaFlexContext } from '@/contexts/MetaFlexContext';
import { recipes } from '@/data/recipes';
import { Recipe } from '@/types/metaflex';
import { Dices, History, ShoppingCart, Filter, X, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { RecipeDetailModal } from './RecipeDetailModal';
import confetti from 'canvas-confetti';

type MealFilter = 'desayuno' | 'almuerzo' | 'cena' | 'snack' | null;
type CalorieFilter = 300 | 500 | 700 | null;

export function SelectorScreen() {
  const { 
    selectedRecipes, 
    addSelectedRecipe, 
    getRecentRecipeIds, 
    hiddenRecipes,
    toggleHiddenRecipe
  } = useMetaFlexContext();

  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [mealFilter, setMealFilter] = useState<MealFilter>(null);
  const [calorieFilter, setCalorieFilter] = useState<CalorieFilter>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [detailRecipe, setDetailRecipe] = useState<Recipe | null>(null);
  const [spinningEmoji, setSpinningEmoji] = useState('🎲');

  const recentIds = getRecentRecipeIds();
  
  // Get available recipes based on filters
  const getAvailableRecipes = () => {
    return recipes.filter(recipe => {
      if (hiddenRecipes.includes(recipe.id)) return false;
      if (recentIds.includes(recipe.id)) return false;
      if (mealFilter && recipe.category !== mealFilter) return false;
      if (calorieFilter && recipe.calories > calorieFilter) return false;
      return true;
    });
  };

  const emojis = ['🥗', '🍳', '🥑', '🍗', '🥕', '🍲', '🥙', '🍜'];

  const spinRoulette = () => {
    const available = getAvailableRecipes();
    if (available.length === 0) return;

    setIsSpinning(true);
    setSelectedRecipe(null);

    // Animate emoji spinning
    let count = 0;
    const interval = setInterval(() => {
      setSpinningEmoji(emojis[count % emojis.length]);
      count++;
    }, 100);

    // Select random recipe after animation
    setTimeout(() => {
      clearInterval(interval);
      const randomIndex = Math.floor(Math.random() * available.length);
      const recipe = available[randomIndex];
      setSelectedRecipe(recipe);
      setIsSpinning(false);
      
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.5 }
      });
    }, 2000);
  };

  const handleSelectRecipe = (recipe: Recipe) => {
    addSelectedRecipe(recipe.id, recipe.category);
    setDetailRecipe(recipe);
  };

  const mealOptions: { id: MealFilter; label: string; emoji: string }[] = [
    { id: 'desayuno', label: 'Desayuno', emoji: '🌅' },
    { id: 'almuerzo', label: 'Almuerzo', emoji: '☀️' },
    { id: 'cena', label: 'Cena', emoji: '🌙' },
    { id: 'snack', label: 'Snack', emoji: '🍎' },
  ];

  const calorieOptions: { id: CalorieFilter; label: string }[] = [
    { id: 300, label: 'Hasta 300 kcal' },
    { id: 500, label: 'Hasta 500 kcal' },
    { id: 700, label: 'Hasta 700 kcal' },
    { id: null, label: 'Cualquiera' },
  ];

  const availableCount = getAvailableRecipes().length;

  // History view
  if (showHistory) {
    const historyRecipes = selectedRecipes
      .slice()
      .reverse()
      .slice(0, 20)
      .map(sr => ({
        ...sr,
        recipe: recipes.find(r => r.id === sr.recipeId)
      }))
      .filter(sr => sr.recipe);

    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-black text-foreground">
            Historial de Selecciones
          </h1>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setShowHistory(false)}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {historyRecipes.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-5xl mb-4">📋</div>
            <p className="text-muted-foreground">
              Aún no has seleccionado recetas
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {historyRecipes.map((item, index) => (
              <button
                key={`${item.recipeId}-${index}`}
                onClick={() => item.recipe && setDetailRecipe(item.recipe)}
                className="w-full bg-card rounded-xl p-4 border border-border hover:border-primary transition-all text-left"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">
                      {new Date(item.date).toLocaleDateString('es-ES', { 
                        weekday: 'short', 
                        day: 'numeric', 
                        month: 'short' 
                      })}
                    </div>
                    <h3 className="font-semibold text-foreground">
                      {item.recipe?.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-primary font-medium">
                        {item.recipe?.calories} kcal
                      </span>
                      <span className="text-xs text-muted-foreground">
                        • {item.meal}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
              </button>
            ))}
        </div>
      )}

      <RecipeDetailModal 
        recipe={detailRecipe}
        open={!!detailRecipe}
        onClose={() => setDetailRecipe(null)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-black text-foreground mb-1">
          ¿Qué Como Hoy?
        </h1>
        <p className="text-muted-foreground text-sm">
          Deja que la ruleta elija tu próxima comida
        </p>
      </div>

      {/* Filters */}
      <div className="space-y-4">
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">
            Tipo de comida
          </label>
          <div className="flex flex-wrap gap-2">
            {mealOptions.map(option => (
              <button
                key={option.id}
                onClick={() => setMealFilter(mealFilter === option.id ? null : option.id)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all',
                  mealFilter === option.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                )}
              >
                {option.emoji} {option.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">
            Calorías máximas
          </label>
          <div className="flex flex-wrap gap-2">
            {calorieOptions.map(option => (
              <button
                key={option.id ?? 'any'}
                onClick={() => setCalorieFilter(option.id)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all',
                  calorieFilter === option.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-xs text-muted-foreground text-center">
          {availableCount} recetas disponibles (excluye las de últimos 7 días)
        </p>
      </div>

      {/* Roulette */}
      <div className="text-center py-6">
        <div 
          className={cn(
            'text-8xl mb-6 inline-block transition-transform',
            isSpinning && 'animate-spin'
          )}
        >
          {isSpinning ? spinningEmoji : '🎲'}
        </div>
        
        <Button
          onClick={spinRoulette}
          disabled={isSpinning || availableCount === 0}
          className="btn-fire text-lg px-10 py-7 rounded-2xl"
        >
          <Dices className={cn('w-6 h-6 mr-2', isSpinning && 'animate-bounce')} />
          {isSpinning ? 'Girando...' : '¿Qué como hoy?'}
        </Button>

        {availableCount === 0 && (
          <p className="text-destructive text-sm mt-4">
            No hay recetas disponibles con estos filtros
          </p>
        )}
      </div>

      {/* Selected Recipe Result */}
      {selectedRecipe && (
        <div className="animate-fade-in">
          <div className="bg-card rounded-2xl p-5 border-2 border-primary">
            <div className="text-center mb-4">
              <span className="text-sm text-primary font-medium">
                ¡Tu receta de hoy!
              </span>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">
                {selectedRecipe.category === 'desayuno' && '🌅'}
                {selectedRecipe.category === 'almuerzo' && '☀️'}
                {selectedRecipe.category === 'cena' && '🌙'}
                {selectedRecipe.category === 'snack' && '🍎'}
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                {selectedRecipe.name}
              </h3>
              <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                <span>⏱️ {selectedRecipe.time} min</span>
                <span>🔥 {selectedRecipe.calories} kcal</span>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <Button 
                onClick={() => handleSelectRecipe(selectedRecipe)}
                className="flex-1 btn-fire"
              >
                Ver Receta Completa
              </Button>
              <Button
                variant="outline"
                onClick={spinRoulette}
              >
                Otra
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* History Button */}
      <div className="flex gap-3">
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => setShowHistory(true)}
        >
          <History className="w-4 h-4 mr-2" />
          Historial
        </Button>
      </div>

      <RecipeDetailModal 
        recipe={detailRecipe}
        open={!!detailRecipe}
        onClose={() => setDetailRecipe(null)}
      />
    </div>
  );
}

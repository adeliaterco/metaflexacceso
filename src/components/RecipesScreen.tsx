import React, { useState } from 'react';
import { Search, Heart, Clock, Flame, Printer, ChevronRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { recipes } from '@/data/recipes';
import { useMetaFlexContext } from '@/contexts/MetaFlexContext';
import { cn } from '@/lib/utils';
import { Recipe } from '@/types/metaflex';
import { RecipeDetailModal } from './RecipeDetailModal';

export function RecipesScreen() {
  const { favorites, toggleFavorite } = useMetaFlexContext();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('todos');
  const [showFavorites, setShowFavorites] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const categories = ['todos', 'desayuno', 'almuerzo', 'cena', 'snack'];

  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.name.toLowerCase().includes(search.toLowerCase()) ||
      recipe.ingredients.some(ing => ing.item.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = category === 'todos' || recipe.category === category;
    const matchesFavorites = !showFavorites || favorites.includes(recipe.id);
    return matchesSearch && matchesCategory && matchesFavorites;
  });

  const categoryEmojis: Record<string, string> = {
    todos: '🍽️',
    desayuno: '🌅',
    almuerzo: '☀️',
    cena: '🌙',
    snack: '🍎',
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black">Recetas Express 🍳</h1>
        <Button variant="outline" size="sm" onClick={() => window.print()} className="no-print">
          <Printer className="w-4 h-4 mr-1" /> Imprimir
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          placeholder="Buscar receta o ingrediente..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 h-12 text-base"
        />
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-print -mx-4 px-4">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={cn(
              'px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all flex items-center gap-1.5',
              'active:scale-95 touch-manipulation',
              category === cat 
                ? 'bg-primary text-primary-foreground shadow-fire' 
                : 'bg-card hover:bg-accent border border-border/50'
            )}
          >
            <span>{categoryEmojis[cat]}</span>
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
        <button
          onClick={() => setShowFavorites(!showFavorites)}
          className={cn(
            'px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all flex items-center gap-1.5',
            'active:scale-95 touch-manipulation',
            showFavorites 
              ? 'bg-primary text-primary-foreground shadow-fire' 
              : 'bg-card hover:bg-accent border border-border/50'
          )}
        >
          <Heart className={cn('w-4 h-4', showFavorites && 'fill-current')} /> 
          Favoritos
        </button>
      </div>

      {/* Recipes Count */}
      <p className="text-sm text-muted-foreground">
        {filteredRecipes.length} receta{filteredRecipes.length !== 1 ? 's' : ''} encontrada{filteredRecipes.length !== 1 ? 's' : ''}
      </p>

      {/* Recipes Grid */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filteredRecipes.map(recipe => (
          <button
            key={recipe.id}
            onClick={() => setSelectedRecipe(recipe)}
            className={cn(
              'card-elevated p-4 text-left transition-all duration-200',
              'hover:shadow-card-hover hover:-translate-y-0.5',
              'active:scale-[0.98] touch-manipulation',
              'group cursor-pointer'
            )}
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-base leading-tight flex-1 pr-2 group-hover:text-primary transition-colors">
                {recipe.name}
              </h3>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(recipe.id);
                }} 
                className="no-print p-1 -m-1 hover:scale-110 transition-transform"
              >
                <Heart className={cn(
                  'w-5 h-5 transition-all',
                  favorites.includes(recipe.id) 
                    ? 'fill-primary text-primary' 
                    : 'text-muted-foreground'
                )} />
              </button>
            </div>
            
            <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {recipe.time} min
              </span>
              <span className="flex items-center gap-1">
                <Flame className="w-4 h-4" />
                {recipe.calories} kcal
              </span>
            </div>
            
            <div className="flex items-center justify-between pt-3 border-t border-border/50">
              <p className="text-xs text-muted-foreground">
                P: {recipe.protein}g | C: {recipe.carbs}g | G: {recipe.fat}g
              </p>
              <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
            </div>
          </button>
        ))}
      </div>

      {filteredRecipes.length === 0 && (
        <div className="text-center py-12">
          <p className="text-4xl mb-3">🍽️</p>
          <p className="text-muted-foreground">No se encontraron recetas</p>
          <p className="text-sm text-muted-foreground mt-1">Intenta con otro término de búsqueda</p>
        </div>
      )}

      {/* Recipe Detail Modal */}
      <RecipeDetailModal
        recipe={selectedRecipe}
        open={!!selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
      />
    </div>
  );
}

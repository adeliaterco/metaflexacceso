import React from 'react';
import { X, Clock, Flame, Users, Heart, ShoppingCart, Printer, ChefHat } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Recipe } from '@/types/metaflex';
import { useMetaFlexContext } from '@/contexts/MetaFlexContext';
import { cn } from '@/lib/utils';

interface RecipeDetailModalProps {
  recipe: Recipe | null;
  open: boolean;
  onClose: () => void;
}

export function RecipeDetailModal({ recipe, open, onClose }: RecipeDetailModalProps) {
  const { favorites, toggleFavorite, addShoppingItem } = useMetaFlexContext();

  if (!recipe) return null;

  const isFavorite = favorites.includes(recipe.id);

  const handleAddToShoppingList = () => {
    recipe.ingredients.forEach(ing => {
      addShoppingItem({
        name: `${ing.amount} ${ing.item}`,
        category: 'otros',
        checked: false,
      });
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const categoryLabels: Record<string, string> = {
    desayuno: '🌅 Desayuno',
    almuerzo: '☀️ Almuerzo',
    cena: '🌙 Cena',
    snack: '🍎 Snack',
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg max-h-[90vh] p-0 overflow-hidden">
        <ScrollArea className="max-h-[90vh]">
          <div className="p-6">
            <DialogHeader className="mb-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <Badge variant="secondary" className="mb-2">
                    {categoryLabels[recipe.category] || recipe.category}
                  </Badge>
                  <DialogTitle className="text-xl font-bold leading-tight">
                    {recipe.name}
                  </DialogTitle>
                </div>
                <button
                  onClick={() => toggleFavorite(recipe.id)}
                  className="p-2 rounded-full hover:bg-accent transition-colors"
                >
                  <Heart
                    className={cn(
                      'w-6 h-6 transition-all',
                      isFavorite ? 'fill-primary text-primary scale-110' : 'text-muted-foreground'
                    )}
                  />
                </button>
              </div>
            </DialogHeader>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="bg-accent/50 rounded-xl p-3 text-center">
                <Clock className="w-5 h-5 mx-auto text-primary mb-1" />
                <p className="font-bold text-lg">{recipe.time}</p>
                <p className="text-xs text-muted-foreground">minutos</p>
              </div>
              <div className="bg-accent/50 rounded-xl p-3 text-center">
                <Flame className="w-5 h-5 mx-auto text-primary mb-1" />
                <p className="font-bold text-lg">{recipe.calories}</p>
                <p className="text-xs text-muted-foreground">kcal</p>
              </div>
              <div className="bg-accent/50 rounded-xl p-3 text-center">
                <Users className="w-5 h-5 mx-auto text-primary mb-1" />
                <p className="font-bold text-lg">{recipe.portions}</p>
                <p className="text-xs text-muted-foreground">porción</p>
              </div>
            </div>

            {/* Macros */}
            <div className="bg-card rounded-xl p-4 mb-6 border border-border/50">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <ChefHat className="w-4 h-4 text-primary" />
                Información Nutricional
              </h4>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary">{recipe.protein}g</div>
                  <div className="text-xs text-muted-foreground">Proteínas</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-amber-500">{recipe.carbs}g</div>
                  <div className="text-xs text-muted-foreground">Carbos</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-500">{recipe.fat}g</div>
                  <div className="text-xs text-muted-foreground">Grasas</div>
                </div>
              </div>
            </div>

            {/* Ingredients */}
            <div className="mb-6">
              <h4 className="font-semibold mb-3 text-lg">📝 Ingredientes</h4>
              <ul className="space-y-2">
                {recipe.ingredients.map((ing, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent/50 transition-colors"
                  >
                    <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                    <span className="font-medium">{ing.amount}</span>
                    <span className="text-muted-foreground">{ing.item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Steps */}
            <div className="mb-6">
              <h4 className="font-semibold mb-3 text-lg">👨‍🍳 Preparación</h4>
              <ol className="space-y-3">
                {recipe.steps.map((step, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </span>
                    <p className="text-sm leading-relaxed pt-1">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Tips */}
            {recipe.tips && (
              <div className="bg-accent/30 rounded-xl p-4 mb-6">
                <p className="text-sm">
                  <span className="font-semibold">💡 Tip: </span>
                  {recipe.tips}
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 no-print">
              <Button
                onClick={handleAddToShoppingList}
                variant="outline"
                className="flex-1 h-12"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                Agregar a Lista
              </Button>
              <Button
                onClick={handlePrint}
                variant="outline"
                className="h-12"
              >
                <Printer className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

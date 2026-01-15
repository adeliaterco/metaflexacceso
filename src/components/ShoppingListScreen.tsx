import React, { useState } from 'react';
import { useMetaFlexContext } from '@/contexts/MetaFlexContext';
import { recipes } from '@/data/recipes';
import { ShoppingItem } from '@/types/metaflex';
import { 
  ShoppingCart, 
  Plus, 
  Trash2, 
  Copy, 
  Check,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

type Category = ShoppingItem['category'];

const categoryInfo: Record<Category, { label: string; emoji: string }> = {
  proteinas: { label: 'Proteínas', emoji: '🥩' },
  vegetales: { label: 'Vegetales', emoji: '🥬' },
  frutas: { label: 'Frutas', emoji: '🍎' },
  lacteos: { label: 'Lácteos', emoji: '🧀' },
  otros: { label: 'Otros', emoji: '🛒' },
};

export function ShoppingListScreen() {
  const { 
    shoppingList, 
    addShoppingItem, 
    toggleShoppingItem, 
    clearCompletedShopping,
    selectedRecipes
  } = useMetaFlexContext();

  const [newItemName, setNewItemName] = useState('');
  const [newItemCategory, setNewItemCategory] = useState<Category>('otros');
  const [showAddForm, setShowAddForm] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<Category[]>(
    Object.keys(categoryInfo) as Category[]
  );

  // Get items from selected recipes this week
  const thisWeekSelections = selectedRecipes.filter(sr => {
    const selectionDate = new Date(sr.date);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return selectionDate >= weekAgo;
  });

  const recipeIngredients = thisWeekSelections.flatMap(sr => {
    const recipe = recipes.find(r => r.id === sr.recipeId);
    if (!recipe) return [];
    return recipe.ingredients.map(ing => ({
      name: `${ing.item} (${ing.amount})`,
      recipeId: recipe.id,
      recipeName: recipe.name
    }));
  });

  const handleAddItem = () => {
    if (!newItemName.trim()) return;
    addShoppingItem({
      name: newItemName.trim(),
      category: newItemCategory,
      checked: false,
    });
    setNewItemName('');
    setShowAddForm(false);
    toast.success('Item agregado');
  };

  const handleAddFromRecipe = (name: string, recipeId: string) => {
    // Check if already in list
    const exists = shoppingList.some(
      item => item.name.toLowerCase() === name.toLowerCase()
    );
    if (exists) {
      toast.info('Este item ya está en la lista');
      return;
    }
    addShoppingItem({
      name,
      category: 'otros',
      checked: false,
      recipeId,
    });
    toast.success('Agregado a la lista');
  };

  const handleCopyList = () => {
    const uncheckedItems = shoppingList.filter(item => !item.checked);
    if (uncheckedItems.length === 0) {
      toast.info('No hay items para copiar');
      return;
    }

    const grouped = Object.entries(categoryInfo).map(([cat, info]) => {
      const items = uncheckedItems.filter(i => i.category === cat);
      if (items.length === 0) return '';
      return `${info.emoji} ${info.label}:\n${items.map(i => `  • ${i.name}`).join('\n')}`;
    }).filter(Boolean).join('\n\n');

    navigator.clipboard.writeText(`🛒 Lista de Compras MetaFlex\n\n${grouped}`);
    toast.success('Lista copiada al portapapeles');
  };

  const toggleCategory = (cat: Category) => {
    setExpandedCategories(prev => 
      prev.includes(cat) 
        ? prev.filter(c => c !== cat) 
        : [...prev, cat]
    );
  };

  const itemsByCategory = Object.keys(categoryInfo).reduce((acc, cat) => {
    acc[cat as Category] = shoppingList.filter(item => item.category === cat);
    return acc;
  }, {} as Record<Category, ShoppingItem[]>);

  const completedCount = shoppingList.filter(i => i.checked).length;
  const totalCount = shoppingList.length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-foreground flex items-center gap-2">
            <ShoppingCart className="w-6 h-6 text-primary" />
            Lista de Compras
          </h1>
          {totalCount > 0 && (
            <p className="text-sm text-muted-foreground">
              {completedCount} de {totalCount} completados
            </p>
          )}
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="icon"
            onClick={handleCopyList}
            disabled={totalCount === 0}
          >
            <Copy className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={clearCompletedShopping}
            disabled={completedCount === 0}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Add from Recipes */}
      {recipeIngredients.length > 0 && (
        <div className="bg-primary/10 rounded-2xl p-4 border border-primary/20">
          <h3 className="font-semibold text-foreground mb-3 text-sm">
            📋 Ingredientes de tus recetas seleccionadas
          </h3>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {recipeIngredients.slice(0, 10).map((ing, index) => (
              <div 
                key={index}
                className="flex items-center justify-between bg-background rounded-lg p-2"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {ing.name}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {ing.recipeName}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  className="ml-2 shrink-0"
                  onClick={() => handleAddFromRecipe(ing.name, ing.recipeId)}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
          {recipeIngredients.length > 10 && (
            <p className="text-xs text-muted-foreground mt-2 text-center">
              +{recipeIngredients.length - 10} ingredientes más
            </p>
          )}
        </div>
      )}

      {/* Shopping List by Category */}
      {totalCount === 0 ? (
        <div className="text-center py-12">
          <div className="text-5xl mb-4">🛒</div>
          <h3 className="font-semibold text-foreground mb-2">Lista vacía</h3>
          <p className="text-muted-foreground text-sm">
            Agrega items manualmente o desde tus recetas
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {(Object.entries(categoryInfo) as [Category, typeof categoryInfo[Category]][]).map(
            ([cat, info]) => {
              const items = itemsByCategory[cat];
              if (items.length === 0) return null;
              const isExpanded = expandedCategories.includes(cat);

              return (
                <div key={cat} className="bg-card rounded-xl border border-border overflow-hidden">
                  <button
                    onClick={() => toggleCategory(cat)}
                    className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
                  >
                    <span className="font-semibold text-foreground flex items-center gap-2">
                      <span>{info.emoji}</span>
                      {info.label}
                      <span className="text-xs text-muted-foreground">
                        ({items.filter(i => !i.checked).length})
                      </span>
                    </span>
                    {isExpanded ? (
                      <ChevronDown className="w-5 h-5 text-muted-foreground" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    )}
                  </button>
                  
                  {isExpanded && (
                    <div className="px-4 pb-4 space-y-2">
                      {items.map(item => (
                        <button
                          key={item.id}
                          onClick={() => toggleShoppingItem(item.id)}
                          className={cn(
                            'w-full flex items-center gap-3 p-3 rounded-lg transition-all text-left',
                            item.checked 
                              ? 'bg-muted/50' 
                              : 'bg-background hover:bg-muted/30'
                          )}
                        >
                          <div className={cn(
                            'w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all',
                            item.checked 
                              ? 'bg-primary border-primary' 
                              : 'border-muted-foreground'
                          )}>
                            {item.checked && <Check className="w-3 h-3 text-primary-foreground" />}
                          </div>
                          <span className={cn(
                            'flex-1 text-sm',
                            item.checked && 'line-through text-muted-foreground'
                          )}>
                            {item.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            }
          )}
        </div>
      )}

      {/* Add Item Form */}
      {showAddForm ? (
        <div className="bg-card rounded-xl p-4 border border-border space-y-4">
          <Input
            placeholder="Nombre del item..."
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
            autoFocus
          />
          <div className="flex flex-wrap gap-2">
            {(Object.entries(categoryInfo) as [Category, typeof categoryInfo[Category]][]).map(
              ([cat, info]) => (
                <button
                  key={cat}
                  onClick={() => setNewItemCategory(cat)}
                  className={cn(
                    'px-3 py-1.5 rounded-full text-xs font-medium transition-all',
                    newItemCategory === cat
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  )}
                >
                  {info.emoji} {info.label}
                </button>
              )
            )}
          </div>
          <div className="flex gap-2">
            <Button onClick={handleAddItem} className="flex-1">
              Agregar
            </Button>
            <Button variant="outline" onClick={() => setShowAddForm(false)}>
              Cancelar
            </Button>
          </div>
        </div>
      ) : (
        <Button 
          onClick={() => setShowAddForm(true)}
          className="w-full"
          variant="outline"
        >
          <Plus className="w-4 h-4 mr-2" />
          Agregar Item
        </Button>
      )}
    </div>
  );
}

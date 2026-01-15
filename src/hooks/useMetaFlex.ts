import { useState, useEffect, useCallback } from 'react';
import { User, WeightEntry, MeasurementEntry, ShoppingItem, SelectedRecipe, ChallengeDay } from '@/types/metaflex';
import { challengeMissions } from '@/data/challengeMissions';

const STORAGE_KEYS = {
  USER: 'metaflex_user',
  WEIGHTS: 'metaflex_weights',
  MEASUREMENTS: 'metaflex_measurements',
  FAVORITES: 'metaflex_favorites',
  SHOPPING: 'metaflex_shopping',
  SELECTED_RECIPES: 'metaflex_selected_recipes',
  CHALLENGE: 'metaflex_challenge',
  CHALLENGE_START: 'metaflex_challenge_start',
  HIDDEN_RECIPES: 'metaflex_hidden_recipes',
};

export function useMetaFlex() {
  const [user, setUser] = useState<User | null>(null);
  const [weights, setWeights] = useState<WeightEntry[]>([]);
  const [measurements, setMeasurements] = useState<MeasurementEntry[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>([]);
  const [selectedRecipes, setSelectedRecipes] = useState<SelectedRecipe[]>([]);
  const [challengeDays, setChallengeDays] = useState<ChallengeDay[]>([]);
  const [challengeStartDate, setChallengeStartDate] = useState<string | null>(null);
  const [hiddenRecipes, setHiddenRecipes] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load all data from localStorage
  useEffect(() => {
    const loadData = () => {
      try {
        const storedUser = localStorage.getItem(STORAGE_KEYS.USER);
        const storedWeights = localStorage.getItem(STORAGE_KEYS.WEIGHTS);
        const storedMeasurements = localStorage.getItem(STORAGE_KEYS.MEASUREMENTS);
        const storedFavorites = localStorage.getItem(STORAGE_KEYS.FAVORITES);
        const storedShopping = localStorage.getItem(STORAGE_KEYS.SHOPPING);
        const storedSelectedRecipes = localStorage.getItem(STORAGE_KEYS.SELECTED_RECIPES);
        const storedChallenge = localStorage.getItem(STORAGE_KEYS.CHALLENGE);
        const storedChallengeStart = localStorage.getItem(STORAGE_KEYS.CHALLENGE_START);
        const storedHiddenRecipes = localStorage.getItem(STORAGE_KEYS.HIDDEN_RECIPES);

        if (storedUser) setUser(JSON.parse(storedUser));
        if (storedWeights) setWeights(JSON.parse(storedWeights));
        if (storedMeasurements) setMeasurements(JSON.parse(storedMeasurements));
        if (storedFavorites) setFavorites(JSON.parse(storedFavorites));
        if (storedShopping) setShoppingList(JSON.parse(storedShopping));
        if (storedSelectedRecipes) setSelectedRecipes(JSON.parse(storedSelectedRecipes));
        if (storedChallenge) setChallengeDays(JSON.parse(storedChallenge));
        if (storedChallengeStart) setChallengeStartDate(storedChallengeStart);
        if (storedHiddenRecipes) setHiddenRecipes(JSON.parse(storedHiddenRecipes));
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  // Save user
  const saveUser = useCallback((newUser: User) => {
    setUser(newUser);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(newUser));
  }, []);

  // Login
  const login = useCallback((name: string, email: string, currentWeight: number, goalWeight: number) => {
    const newUser: User = {
      name,
      email,
      startDate: new Date().toISOString(),
      currentWeight,
      goalWeight,
      reminderTime: '08:00',
      useKg: true,
      darkMode: false,
    };
    saveUser(newUser);
    
    // Add initial weight entry
    const initialWeight: WeightEntry = {
      date: new Date().toISOString().split('T')[0],
      weight: currentWeight,
      time: new Date().toTimeString().split(' ')[0],
    };
    setWeights([initialWeight]);
    localStorage.setItem(STORAGE_KEYS.WEIGHTS, JSON.stringify([initialWeight]));
  }, [saveUser]);

  // Logout
  const logout = useCallback(() => {
    Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
    setUser(null);
    setWeights([]);
    setMeasurements([]);
    setFavorites([]);
    setShoppingList([]);
    setSelectedRecipes([]);
    setChallengeDays([]);
    setChallengeStartDate(null);
    setHiddenRecipes([]);
  }, []);

  // Add weight entry
  const addWeight = useCallback((weight: number) => {
    const today = new Date().toISOString().split('T')[0];
    const existingIndex = weights.findIndex(w => w.date === today);
    
    const newEntry: WeightEntry = {
      date: today,
      weight,
      time: new Date().toTimeString().split(' ')[0],
    };

    let newWeights: WeightEntry[];
    if (existingIndex >= 0) {
      newWeights = [...weights];
      newWeights[existingIndex] = newEntry;
    } else {
      newWeights = [...weights, newEntry];
    }

    newWeights.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    setWeights(newWeights);
    localStorage.setItem(STORAGE_KEYS.WEIGHTS, JSON.stringify(newWeights));

    // Update current weight in user
    if (user) {
      const updatedUser = { ...user, currentWeight: weight };
      saveUser(updatedUser);
    }
  }, [weights, user, saveUser]);

  // Get today's weight
  const getTodayWeight = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    return weights.find(w => w.date === today);
  }, [weights]);

  // Calculate streak
  const calculateStreak = useCallback(() => {
    if (weights.length === 0) return 0;

    const sortedWeights = [...weights].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const lastEntry = new Date(sortedWeights[0].date);
    lastEntry.setHours(0, 0, 0, 0);
    
    const daysDiff = Math.floor((today.getTime() - lastEntry.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysDiff > 1) return 0;

    let streak = 1;
    for (let i = 0; i < sortedWeights.length - 1; i++) {
      const current = new Date(sortedWeights[i].date);
      const previous = new Date(sortedWeights[i + 1].date);
      const diff = Math.floor((current.getTime() - previous.getTime()) / (1000 * 60 * 60 * 24));
      
      if (diff === 1) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  }, [weights]);

  // Get days in program
  const getDaysInProgram = useCallback(() => {
    if (!user?.startDate) return 0;
    const start = new Date(user.startDate);
    const today = new Date();
    return Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  }, [user]);

  // Add measurement
  const addMeasurement = useCallback((measurement: Omit<MeasurementEntry, 'date'>) => {
    const newEntry: MeasurementEntry = {
      ...measurement,
      date: new Date().toISOString().split('T')[0],
    };
    const newMeasurements = [...measurements, newEntry];
    setMeasurements(newMeasurements);
    localStorage.setItem(STORAGE_KEYS.MEASUREMENTS, JSON.stringify(newMeasurements));
  }, [measurements]);

  // Toggle favorite
  const toggleFavorite = useCallback((recipeId: string) => {
    const newFavorites = favorites.includes(recipeId)
      ? favorites.filter(id => id !== recipeId)
      : [...favorites, recipeId];
    setFavorites(newFavorites);
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(newFavorites));
  }, [favorites]);

  // Shopping list functions
  const addShoppingItem = useCallback((item: Omit<ShoppingItem, 'id'>) => {
    const newItem: ShoppingItem = { ...item, id: Date.now().toString() };
    const newList = [...shoppingList, newItem];
    setShoppingList(newList);
    localStorage.setItem(STORAGE_KEYS.SHOPPING, JSON.stringify(newList));
  }, [shoppingList]);

  const toggleShoppingItem = useCallback((itemId: string) => {
    const newList = shoppingList.map(item =>
      item.id === itemId ? { ...item, checked: !item.checked } : item
    );
    setShoppingList(newList);
    localStorage.setItem(STORAGE_KEYS.SHOPPING, JSON.stringify(newList));
  }, [shoppingList]);

  const clearCompletedShopping = useCallback(() => {
    const newList = shoppingList.filter(item => !item.checked);
    setShoppingList(newList);
    localStorage.setItem(STORAGE_KEYS.SHOPPING, JSON.stringify(newList));
  }, [shoppingList]);

  // Selected recipes
  const addSelectedRecipe = useCallback((recipeId: string, meal: SelectedRecipe['meal']) => {
    const newSelection: SelectedRecipe = {
      recipeId,
      date: new Date().toISOString().split('T')[0],
      meal,
    };
    const newSelections = [...selectedRecipes, newSelection];
    setSelectedRecipes(newSelections);
    localStorage.setItem(STORAGE_KEYS.SELECTED_RECIPES, JSON.stringify(newSelections));
  }, [selectedRecipes]);

  // Get recent recipe IDs (last 7 days)
  const getRecentRecipeIds = useCallback(() => {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    return selectedRecipes
      .filter(r => new Date(r.date) >= sevenDaysAgo)
      .map(r => r.recipeId);
  }, [selectedRecipes]);

  // Challenge functions
  const startChallenge = useCallback(() => {
    const startDate = new Date().toISOString().split('T')[0];
    setChallengeStartDate(startDate);
    localStorage.setItem(STORAGE_KEYS.CHALLENGE_START, startDate);
    
    const initialDays: ChallengeDay[] = challengeMissions.map(m => ({
      ...m,
      completed: false,
    }));
    setChallengeDays(initialDays);
    localStorage.setItem(STORAGE_KEYS.CHALLENGE, JSON.stringify(initialDays));
  }, []);

  const toggleChallengeDay = useCallback((day: number) => {
    const newDays = challengeDays.map(d => {
      if (d.day === day) {
        return {
          ...d,
          completed: !d.completed,
          completedAt: !d.completed ? new Date().toISOString() : undefined,
        };
      }
      return d;
    });
    setChallengeDays(newDays);
    localStorage.setItem(STORAGE_KEYS.CHALLENGE, JSON.stringify(newDays));
  }, [challengeDays]);

  const getChallengeDay = useCallback(() => {
    if (!challengeStartDate) return 0;
    const start = new Date(challengeStartDate);
    const today = new Date();
    return Math.min(21, Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1);
  }, [challengeStartDate]);

  // Hidden recipes
  const toggleHiddenRecipe = useCallback((recipeId: string) => {
    const newHidden = hiddenRecipes.includes(recipeId)
      ? hiddenRecipes.filter(id => id !== recipeId)
      : [...hiddenRecipes, recipeId];
    setHiddenRecipes(newHidden);
    localStorage.setItem(STORAGE_KEYS.HIDDEN_RECIPES, JSON.stringify(newHidden));
  }, [hiddenRecipes]);

  // Update user settings
  const updateUserSettings = useCallback((settings: Partial<User>) => {
    if (!user) return;
    const updatedUser = { ...user, ...settings };
    saveUser(updatedUser);
  }, [user, saveUser]);

  // Get weight statistics
  const getWeightStats = useCallback(() => {
    if (weights.length === 0) return { weeklyChange: 0, totalChange: 0 };

    const sortedWeights = [...weights].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    const latestWeight = sortedWeights[0]?.weight || 0;
    const initialWeight = sortedWeights[sortedWeights.length - 1]?.weight || latestWeight;

    // Weekly change
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const weekAgoWeight = sortedWeights.find(w => new Date(w.date) <= sevenDaysAgo)?.weight || latestWeight;

    return {
      weeklyChange: latestWeight - weekAgoWeight,
      totalChange: latestWeight - initialWeight,
    };
  }, [weights]);

  return {
    user,
    weights,
    measurements,
    favorites,
    shoppingList,
    selectedRecipes,
    challengeDays,
    challengeStartDate,
    hiddenRecipes,
    isLoading,
    login,
    logout,
    addWeight,
    getTodayWeight,
    calculateStreak,
    getDaysInProgram,
    addMeasurement,
    toggleFavorite,
    addShoppingItem,
    toggleShoppingItem,
    clearCompletedShopping,
    addSelectedRecipe,
    getRecentRecipeIds,
    startChallenge,
    toggleChallengeDay,
    getChallengeDay,
    toggleHiddenRecipe,
    updateUserSettings,
    getWeightStats,
    saveUser,
  };
}

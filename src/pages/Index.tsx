import React, { useState } from 'react';
import { NavigationTab } from '@/types/metaflex';
import { MetaFlexProvider, useMetaFlexContext } from '@/contexts/MetaFlexContext';
import { LoginScreen } from '@/components/LoginScreen';
import { BottomNav } from '@/components/BottomNav';
import { Sidebar } from '@/components/Sidebar';
import { DashboardScreen } from '@/components/DashboardScreen';
import { RecipesScreen } from '@/components/RecipesScreen';
import { ProfileScreen } from '@/components/ProfileScreen';
import { StatsScreen } from '@/components/StatsScreen';
import { ChallengeScreen } from '@/components/ChallengeScreen';
import { SelectorScreen } from '@/components/SelectorScreen';
import { ShoppingListScreen } from '@/components/ShoppingListScreen';
import { MeasurementsScreen } from '@/components/MeasurementsScreen';

function AppContent() {
  const { user, isLoading } = useMetaFlexContext();
  const [activeTab, setActiveTab] = useState<NavigationTab>('inicio');

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="text-5xl animate-fire-pulse mb-4">🔥</div>
          <p className="text-muted-foreground">Cargando MetaFlex...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginScreen />;
  }

  const renderScreen = () => {
    switch (activeTab) {
      case 'inicio': return <DashboardScreen onNavigate={(tab) => setActiveTab(tab as NavigationTab)} />;
      case 'estadisticas': return <StatsScreen />;
      case 'recetas': return <RecipesScreen />;
      case 'perfil': return <ProfileScreen />;
      case 'desafio': return <ChallengeScreen />;
      case 'selector': return <SelectorScreen />;
      case 'compras': return <ShoppingListScreen />;
      case 'medidas': return <MeasurementsScreen />;
      default: return <DashboardScreen onNavigate={(tab) => setActiveTab(tab as NavigationTab)} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="w-full p-4 pb-24 lg:pb-6 lg:pl-72 lg:pr-6 max-w-4xl lg:max-w-none mx-auto">
        {renderScreen()}
      </main>
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

const Index = () => (
  <MetaFlexProvider>
    <AppContent />
  </MetaFlexProvider>
);

export default Index;

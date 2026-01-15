import React, { createContext, useContext, ReactNode } from 'react';
import { useMetaFlex } from '@/hooks/useMetaFlex';

type MetaFlexContextType = ReturnType<typeof useMetaFlex>;

const MetaFlexContext = createContext<MetaFlexContextType | null>(null);

export function MetaFlexProvider({ children }: { children: ReactNode }) {
  const metaflex = useMetaFlex();

  return (
    <MetaFlexContext.Provider value={metaflex}>
      {children}
    </MetaFlexContext.Provider>
  );
}

export function useMetaFlexContext() {
  const context = useContext(MetaFlexContext);
  if (!context) {
    throw new Error('useMetaFlexContext must be used within MetaFlexProvider');
  }
  return context;
}

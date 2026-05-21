import { createContext, useContext, useRef, useCallback } from 'react';
import type { ReactNode } from 'react';

interface ScrollContextType {
  pendingSection: React.MutableRefObject<string | null>;
  scrollToSection: (sectionId: string | null) => void;
  consumePendingSection: () => string | null;
}

const ScrollContext = createContext<ScrollContextType | null>(null);

export function ScrollProvider({ children }: { children: ReactNode }) {
  const pendingSection = useRef<string | null>(null);

  const scrollToSection = useCallback((sectionId: string | null) => {
    pendingSection.current = sectionId;
  }, []);

  const consumePendingSection = useCallback(() => {
    const section = pendingSection.current;
    pendingSection.current = null;
    return section;
  }, []);

  return (
    <ScrollContext.Provider value={{ pendingSection, scrollToSection, consumePendingSection }}>
      {children}
    </ScrollContext.Provider>
  );
}

export function useScrollContext() {
  const ctx = useContext(ScrollContext);
  if (!ctx) throw new Error('useScrollContext must be used within ScrollProvider');
  return ctx;
}

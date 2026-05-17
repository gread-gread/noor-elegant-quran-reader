import { create } from 'zustand';
import { persist } from 'zustand/middleware';
export type DisplayMode = 'both' | 'arabic';
interface QuranState {
  translationId: string;
  displayMode: DisplayMode;
  setTranslationId: (id: string) => void;
  setDisplayMode: (mode: DisplayMode) => void;
}
export const useQuranStore = create<QuranState>()(
  persist(
    (set) => ({
      translationId: 'fr.hamidullah',
      displayMode: 'both',
      setTranslationId: (id) => set({ translationId: id }),
      setDisplayMode: (mode) => set({ displayMode: mode }),
    }),
    {
      name: 'noor-quran-settings',
    }
  )
);
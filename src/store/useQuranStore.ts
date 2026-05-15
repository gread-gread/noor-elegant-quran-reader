import { create } from 'zustand';
interface QuranState {
  translationId: string;
  setTranslationId: (id: string) => void;
}
export const useQuranStore = create<QuranState>((set) => ({
  translationId: 'fr.hamidullah',
  setTranslationId: (id) => set({ translationId: id }),
}));
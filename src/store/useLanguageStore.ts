// store/useLanguageStore.ts
import { create } from "zustand";

interface LanguageState {
  language: string;
  setLanguage: (lang: string) => void;
  translations: Record<string, string>;
  setTranslation: (key: string, value: string) => void;
}

export const useLanguageStore = create<LanguageState>((set) => ({
  language: "en",
  translations: {},
  setLanguage: (lang) => set({ language: lang }),
  setTranslation: (key, value) =>
    set((state) => ({
      translations: { ...state.translations, [key]: value },
    })),
}));

// hooks/useTranslateBackend.ts
import { useLanguageStore } from "@/store/useLanguageStore";
import { useEffect } from "react";

export default function useTranslateBackend() {
  const language = useLanguageStore((state) => state.language);
  const translations = useLanguageStore((state) => state.translations);
  const setTranslation = useLanguageStore((state) => state.setTranslation);

  const t = (text: string) => {
    if (language === "en") return text;
    return translations[text] || text;
  };

  useEffect(() => {
    Object.keys(translations).forEach(async (text) => {
      // Skip if already translated
      if (language === "en" || translations[text]) return;

      try {
        const res = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, to: language }),
        });

        const data = await res.json();
        setTranslation(text, data.translated);
      } catch (err) {
        console.error("Translation failed", err);
      }
    });
  }, [language]);

  return { t };
}

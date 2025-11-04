// components/pages/LanguageSelector.tsx
"use client";

import { useLanguageStore } from "@/store/useLanguageStore";
import { useState } from "react";

const LanguageSelector = () => {
  const { language, setLanguage } = useLanguageStore();
  const [open, setOpen] = useState(false);

  const languages = [
    { code: "en", label: "English" },
    { code: "ar", label: "Arabic" },
    { code: "bn", label: "Bengali" },
    { code: "zh", label: "Chinese" },
    { code: "fr", label: "French" },
    { code: "hi", label: "Hindi" },
    { code: "pt", label: "Portuguese" },
  ];

  const handleSelect = (code: string) => {
    setLanguage(code);
    setOpen(false);
  };

  return (
    <div className="ltn__drop-menu ltn__currency-menu ltn__language-menu">
      <ul>
        <li className={`dropdown ${open ? "show" : ""}`}>
          <a
            href="#"
            className="dropdown-toggle"
            onClick={(e) => {
              e.preventDefault();
              setOpen(!open);
            }}
          >
            <span className="active-currency">
              {languages.find((l) => l.code === language)?.label || "English"}
            </span>
          </a>

          <ul className={`dropdown-menu ${open ? "show" : ""}`}>
            {languages.map((l) => (
              <li key={l.code}>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(l.code);
                  }}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </li>
      </ul>
    </div>
  );
};

export default LanguageSelector;

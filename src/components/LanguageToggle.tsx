"use client";

import { Languages } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center rounded-md border border-slate-200 bg-white p-1 text-sm font-bold text-best-navy">
      <Languages className="mx-2 h-4 w-4 text-best-green" aria-hidden="true" />
      <button
        type="button"
        onClick={() => setLanguage("en")}
        className={`focus-ring rounded px-2 py-1 transition ${language === "en" ? "bg-best-green text-white" : "hover:bg-best-mist"}`}
        aria-pressed={language === "en"}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage("ar")}
        className={`focus-ring rounded px-2 py-1 transition ${language === "ar" ? "bg-best-green text-white" : "hover:bg-best-mist"}`}
        aria-pressed={language === "ar"}
      >
        عربي
      </button>
    </div>
  );
}

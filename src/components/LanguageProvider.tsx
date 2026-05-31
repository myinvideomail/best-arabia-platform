"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { placeholderTranslations, translations } from "@/lib/translations";

type Language = "en" | "ar";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: (value: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);
const originalText = new WeakMap<Text, string>();
const originalPlaceholders = new WeakMap<HTMLInputElement | HTMLTextAreaElement, string>();
const originalOptions = new WeakMap<HTMLOptionElement, string>();

function translateText(value: string, language: Language) {
  if (language === "en") return value;
  return translations[value.trim()] ?? value;
}

function translateDom(language: Language) {
  const root = document.body;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      if (["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
      if (!node.nodeValue?.trim()) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);

  nodes.forEach((node) => {
    const original = originalText.get(node) ?? node.nodeValue ?? "";
    originalText.set(node, original);
    const nextValue = language === "ar" ? translateText(original, language) : original;
    if (node.nodeValue !== nextValue) node.nodeValue = nextValue;
  });

  document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[placeholder]").forEach((element) => {
    const original = originalPlaceholders.get(element) ?? element.placeholder;
    originalPlaceholders.set(element, original);
    const nextPlaceholder = language === "ar" ? placeholderTranslations[original] ?? original : original;
    if (element.placeholder !== nextPlaceholder) element.placeholder = nextPlaceholder;
  });

  document.querySelectorAll<HTMLOptionElement>("option").forEach((option) => {
    const original = originalOptions.get(option) ?? option.textContent ?? "";
    originalOptions.set(option, original);
    const nextValue = language === "ar" ? translateText(original, language) : original;
    if (option.textContent !== nextValue) option.textContent = nextValue;
  });
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem("bst-arabia-platform-language");
    if (stored === "ar" || stored === "en") setLanguageState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("font-arabic", language === "ar");
    window.localStorage.setItem("bst-arabia-platform-language", language);
    let frame = window.requestAnimationFrame(() => translateDom(language));
    const observer = new MutationObserver(() => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => translateDom(language));
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [language]);

  const value = useMemo<LanguageContextValue>(() => ({
    language,
    setLanguage(language) {
      setLanguageState(language);
    },
    toggleLanguage() {
      setLanguageState((current) => (current === "en" ? "ar" : "en"));
    },
    t(value) {
      return translateText(value, language);
    }
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used within LanguageProvider");
  return value;
}

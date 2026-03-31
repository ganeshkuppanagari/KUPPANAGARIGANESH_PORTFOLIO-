"use client";

import { ThemeProvider } from "next-themes";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import type { Template } from "@/types";

// Theme accent context
interface ThemeAccentContextType {
  accent: string;
  setAccent: (accent: string) => void;
  template: Template;
  setTemplate: (t: Template) => void;
}

const ThemeAccentContext = createContext<ThemeAccentContextType>({
  accent: "purple",
  setAccent: () => {},
  template: "professional",
  setTemplate: () => {},
});

export function useThemeAccent() {
  return useContext(ThemeAccentContext);
}

export function Providers({ children }: { children: ReactNode }) {
  const [accent, setAccentState] = useState("purple");
  const [template, setTemplateState] = useState<Template>("professional");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedAccent = localStorage.getItem("accent") || "purple";
    const savedTemplate = (localStorage.getItem("template") as Template) || "professional";
    setAccentState(savedAccent);
    setTemplateState(savedTemplate);
    document.documentElement.setAttribute("data-accent", savedAccent);
  }, []);

  const setAccent = (a: string) => {
    setAccentState(a);
    localStorage.setItem("accent", a);
    document.documentElement.setAttribute("data-accent", a);
  };

  const setTemplate = (t: Template) => {
    setTemplateState(t);
    localStorage.setItem("template", t);
  };

  return (
    <ThemeAccentContext.Provider value={{ accent, setAccent, template, setTemplate }}>
      <ThemeProvider
        attribute="class"
        defaultTheme="dark"
        enableSystem
        disableTransitionOnChange={false}
      >
        {children}
      </ThemeProvider>
    </ThemeAccentContext.Provider>
  );
}

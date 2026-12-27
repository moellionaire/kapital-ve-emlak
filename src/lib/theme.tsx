import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Keep the server and first client render identical; the head bootstrap sets the
  // correct palette before paint, then this effect syncs the control after hydration.
  const [theme, setTheme] = useState<Theme>("light");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    let initial: Theme = root.classList.contains("dark") ? "dark" : "light";
    try {
      const saved = window.localStorage.getItem("milyonchu-theme");
      if (saved === "dark" || saved === "light") initial = saved;
    } catch {
      // The early document theme remains usable when storage is unavailable.
    }
    setTheme(initial);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.dataset["theme"] = theme;
    root.style.colorScheme = theme;
    try {
      window.localStorage.setItem("milyonchu-theme", theme);
    } catch {
      // Theme still works for this session when storage is unavailable.
    }
  }, [theme, hydrated]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => current === "dark" ? "light" : "dark");
  }, []);

  const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}

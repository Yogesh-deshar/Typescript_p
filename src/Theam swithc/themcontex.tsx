import { useMemo, useState, type ReactNode } from "react";
import { TheamContext, type Theme } from "./theme-context";

export function Theamprovider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const value = useMemo(() => ({ theme, toggleTheme }), [theme]);

  return (
    <TheamContext.Provider value={value}>{children}</TheamContext.Provider>
  );
}

import { createContext } from "react";
import type { ReactNode } from "react";

export type Theme = "light" | "dark";

interface ThemeContextData {
    theme: Theme;
    toggleTheme: () => void;
}

export interface ThemeProviderProps {
    children: ReactNode;
}

export const ThemeContext = createContext<ThemeContextData | null>(null);
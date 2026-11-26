import type { ReactNode } from "react";
import { createContext } from "react";

export type Language = "portuguese" | "english";

export interface ILanguageContextData {
    language: Language;
    toggleLanguage: () => void;
}

export interface ILanguageProviderProps {
    children: ReactNode;
}

export const LanguageContext = createContext<ILanguageContextData | null>(null);

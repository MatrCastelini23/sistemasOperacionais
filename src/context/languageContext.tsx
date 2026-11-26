import { useEffect } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { LanguageContext } from "./languageContextValue";
import type { Language } from "./languageContextValue";
import type { ILanguageProviderProps } from "./languageContextValue";

export function LanguageProvider({ children }: ILanguageProviderProps) {
    const [language, setLanguage] = useLocalStorage({ key: "language", value: "portuguese" });

    useEffect(() => {
        document.documentElement.lang = language === "portuguese" ? "pt-BR" : "en";
    }, [language])

    function toggleLanguage() {
        setLanguage((current) => (current === "portuguese" ? "english" : "portuguese"));
    }

    return (
        <LanguageContext.Provider value={{ language: language as Language, toggleLanguage }}>
            {children}
        </LanguageContext.Provider>
    )
}

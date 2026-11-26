import { useEffect, } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { ThemeProviderProps } from "./themeContextValue";
import { ThemeContext } from "./themeContextValue";
import type { Theme } from "./themeContextValue";

export function ThemeProvider({ children }: ThemeProviderProps) {
    const [theme, setTheme] = useLocalStorage({ key: "theme", value: "light" });

    useEffect(() => {
        const root = document.documentElement;
        if (theme === "dark") {
            root.classList.add("dark");
        } else {
            root.classList.remove("dark");
        }
    }, [theme]);

    function toggleTheme() {
        setTheme((current) => (current === "light" ? "dark" : "light"));
    }

    return (
        <ThemeContext.Provider value={{ theme: theme as Theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

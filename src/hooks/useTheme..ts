import { useAnyContext } from "./useAnyContext";
import { ThemeContext } from "../context/themeContextValue";

export function useTheme() {
    return useAnyContext(ThemeContext);
}

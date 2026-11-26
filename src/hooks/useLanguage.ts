import { useAnyContext } from "./useAnyContext";
import { LanguageContext } from "../context/languageContextValue";

export function useLanguage() {
    return useAnyContext(LanguageContext);
}
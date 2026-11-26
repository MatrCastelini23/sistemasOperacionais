import { useEffect, useState } from "react";

interface IUseLocalStorage {
    key: string,
    value: string,
}

export function useLocalStorage({ key, value }: IUseLocalStorage) {
    const [valor, setValor] = useState(() => {
        try {
            return localStorage.getItem(key) ?? value;
        } catch (error) {
            reportError(error);
            return value;
        }
    })

    useEffect(() => {
        try {
            localStorage.setItem(key, valor);
        } catch (error) {
            reportError(error);
        }
    }, [key, valor])

    return [valor, setValor] as const;
}
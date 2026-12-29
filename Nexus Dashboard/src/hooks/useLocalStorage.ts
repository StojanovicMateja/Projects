import { useEffect, useState } from "react";

// Genericki hook koji cuva React stanje u localStorage-u.
// T predstavlja tip podatka koji zelimo da cuvamo.
export function useLocalStorage<T>(key: string, initialValue: T) {
  // Funkcija za inicijalizaciju se izvrsava samo pri prvom renderovanju.
  const [value, setValue] = useState<T>(() => {
    try {
      const storedValue = localStorage.getItem(key);
      return storedValue ? (JSON.parse(storedValue) as T) : initialValue;
    } catch (error) {
      console.error(`Ne mogu da procitam localStorage kljuc "${key}":`, error);
      return initialValue;
    }
  });

  // Svaka promena stanja se automatski upisuje u localStorage.
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Ne mogu da sacuvam localStorage kljuc "${key}":`, error);
    }
  }, [key, value]);

  return [value, setValue] as const;
}

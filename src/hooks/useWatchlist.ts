import { useCallback, useSyncExternalStore } from 'react';

const STORAGE_KEY = 'cinedb:watchlist';
const listeners = new Set<() => void>();
let cache: string[] | null = null;

const read = (): string[] => {
    if (cache) return cache;
    try {
        cache = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]') as string[];
    } catch {
        cache = [];
    }
    return cache;
};

const write = (next: string[]) => {
    cache = next;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};

/** Watchlist shared by every card, persisted in localStorage (external store, no context needed). */
export const useWatchlist = () => {
    const ids = useSyncExternalStore(subscribe, read);

    const toggle = useCallback((id: string) => {
        const current = read();
        write(current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
    }, []);

    return { ids, has: (id: string) => ids.includes(id), toggle };
};

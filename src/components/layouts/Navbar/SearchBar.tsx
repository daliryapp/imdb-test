import { useDeferredValue, useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import Icon from '@/components/ui/Icon';
import { useSearchTitles } from '@/services/api/features/titles';
import { searchCategories } from './menuGroups';

const SearchBar = () => {
    // ===== states and declarations =====
    const navigate = useNavigate();
    const listId = useId();
    const wrapperRef = useRef<HTMLFormElement>(null);
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState(searchCategories[0]);
    const [categoryOpen, setCategoryOpen] = useState(false);
    const [focused, setFocused] = useState(false);
    const deferredQuery = useDeferredValue(query.trim());

    // ===== services =====
    const { data: suggestions, isLoading } = useSearchTitles(deferredQuery);

    // ===== effects =====
    useEffect(() => {
        const onPointerDown = (event: PointerEvent) => {
            if (wrapperRef.current?.contains(event.target as Node)) return;
            setFocused(false);
            setCategoryOpen(false);
        };
        document.addEventListener('pointerdown', onPointerDown);
        return () => document.removeEventListener('pointerdown', onPointerDown);
    }, []);

    // ===== handlers =====
    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        if (!query.trim()) return;
        setFocused(false);
        navigate(`/find?q=${encodeURIComponent(query.trim())}&ref=${encodeURIComponent(category)}`);
    };

    const showPanel = focused && deferredQuery.length >= 2;

    return (
        <form ref={wrapperRef} onSubmit={handleSubmit} role="search" className="relative flex h-9 min-w-0 flex-1 rounded bg-white text-black">
            <div className="relative">
                <button
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={categoryOpen}
                    onClick={() => setCategoryOpen((open) => !open)}
                    className="flex h-full items-center gap-0.5 rounded-s border-e border-black/20 px-2 text-sm font-medium hover:bg-black/5"
                >
                    <span className="hidden sm:inline">{category}</span>
                    <Icon name="chevronDown" size={20} />
                </button>
                {categoryOpen && (
                    <ul role="listbox" className="absolute start-0 top-full z-30 mt-1 w-44 rounded bg-surface py-1 text-sm text-white shadow-xl ring-1 ring-white/20">
                        {searchCategories.map((item) => (
                            <li key={item} role="option" aria-selected={item === category}>
                                <button type="button" onClick={() => { setCategory(item); setCategoryOpen(false); }} className="w-full px-4 py-2 text-start hover:bg-white/10">
                                    {item}
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
            <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onFocus={() => setFocused(true)}
                type="search"
                placeholder="Search CineDB"
                aria-label="Search CineDB"
                aria-controls={listId}
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent px-3 text-base outline-none placeholder:text-black/50"
            />
            <button type="submit" aria-label="Submit search" className="flex w-10 items-center justify-center rounded-e text-black/70 hover:bg-black/5">
                <Icon name="search" size={22} />
            </button>
            {showPanel && (
                <ul id={listId} className="absolute inset-x-0 top-full z-30 mt-1 overflow-hidden rounded bg-surface text-white shadow-xl ring-1 ring-white/20">
                    {isLoading && <li className="px-4 py-3 text-sm text-muted">Searching…</li>}
                    {!isLoading && suggestions.length === 0 && <li className="px-4 py-3 text-sm text-muted">No results for “{deferredQuery}”</li>}
                    {suggestions.map((item) => (
                        <li key={item.id}>
                            <Link to={`/find?q=${encodeURIComponent(item.title)}`} onClick={() => setFocused(false)} className="flex items-center gap-3 px-4 py-2 hover:bg-white/10">
                                <img src={item.image} alt="" loading="lazy" width={32} height={48} className="h-12 w-8 shrink-0 rounded-sm object-cover" />
                                <span>
                                    <span className="block text-sm font-medium">{item.title}</span>
                                    <span className="block text-xs text-muted">{item.year} · {item.kind === 'tv' ? 'TV Series' : 'Movie'}</span>
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </form>
    );
};

export default SearchBar;

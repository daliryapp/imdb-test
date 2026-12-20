import { useState } from 'react';
import { Link } from 'react-router';
import Icon from '@/components/ui/Icon';
import Logo from '@/components/layouts/Logo';
import { useWatchlist } from '@/hooks/useWatchlist';
import MenuDrawer from './MenuDrawer';
import SearchBar from './SearchBar';

const linkClass = 'flex items-center gap-1 rounded px-3 py-2 text-sm font-bold whitespace-nowrap hover:bg-white/10';

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const { ids } = useWatchlist();

    return (
        <header className="bg-nav">
            <div className="mx-auto flex h-14 max-w-[1280px] items-center gap-2 px-3 sm:gap-3 sm:px-4">
                <Logo />
                <button type="button" onClick={() => setMenuOpen(true)} aria-label="Open menu" className={linkClass}>
                    <Icon name="menu" size={24} />
                    <span className="hidden md:inline">Menu</span>
                </button>
                <SearchBar />
                <Link to="/find?q=CineDBPro" className="hidden items-center px-2 text-lg font-black text-white/90 hover:text-accent lg:flex">
                    CineDB<span className="text-link">Plus</span>
                </Link>
                <span className="hidden h-6 w-px bg-white/20 lg:block" />
                <Link to="/watchlist" className={linkClass}>
                    <span className="relative">
                        <Icon name="bookmark" size={24} />
                        {ids.length > 0 && (
                            <span className="absolute -end-2 -top-1 rounded-full bg-accent px-1 text-[10px] leading-4 font-bold text-black">{ids.length}</span>
                        )}
                    </span>
                    <span className="hidden md:inline">Watchlist</span>
                </Link>
                <Link to="/signin" className={linkClass}>
                    Sign In
                </Link>
                <button type="button" className={`${linkClass} hidden sm:flex`}>
                    EN <Icon name="chevronDown" size={18} />
                </button>
            </div>
            <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
        </header>
    );
};

export default Navbar;

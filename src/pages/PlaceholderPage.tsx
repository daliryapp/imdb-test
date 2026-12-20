import { Link, useLocation, useSearchParams } from 'react-router';

const titles: Record<string, string> = {
    '/find': 'Search results',
    '/watchlist': 'Your Watchlist',
    '/signin': 'Sign in',
};

/** Stand-in for every page that is outside the scope of the home-page assignment. */
const PlaceholderPage = () => {
    const { pathname } = useLocation();
    const [params] = useSearchParams();
    const query = params.get('q');
    const heading = pathname.startsWith('/title/') ? 'Title page' : (titles[pathname] ?? 'Page');

    return (
        <div className="mx-auto max-w-[1280px] px-4 py-24 text-center">
            <h1 className="text-3xl font-bold">{heading}</h1>
            {query && <p className="mt-2 text-muted">You searched for “{query}”.</p>}
            <p className="mt-4 text-muted">This page is not part of the home-page project yet.</p>
            <Link to="/" className="mt-6 inline-block rounded bg-accent px-6 py-2 font-bold text-black hover:brightness-110">
                Back to CineDB home
            </Link>
        </div>
    );
};

export default PlaceholderPage;

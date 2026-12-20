import { Link } from 'react-router';
import Icon from '@/components/ui/Icon';
import SectionHeading from '@/components/ui/SectionHeading';
import { useWatchlist } from '@/hooks/useWatchlist';

const WatchlistPrompt = () => {
    const { ids } = useWatchlist();

    return (
        <section aria-label="From your Watchlist">
            <SectionHeading title="From your Watchlist" subtitle="Movies and TV shows that you have watchlisted" to="/watchlist" />
            <div className="flex flex-col items-center gap-3 rounded-lg bg-surface px-6 py-12 text-center">
                <Icon name="bookmark" size={56} className="text-white/40" />
                {ids.length === 0 ? (
                    <>
                        <p className="text-lg font-bold">Sign in to access your Watchlist</p>
                        <p className="max-w-md text-sm text-muted">
                            Save shows and movies to keep track of what you want to watch. Tap the bookmark on any title to try it.
                        </p>
                    </>
                ) : (
                    <>
                        <p className="text-lg font-bold">You have {ids.length} saved {ids.length === 1 ? 'title' : 'titles'}</p>
                        <p className="max-w-md text-sm text-muted">Sign in to sync your Watchlist across devices.</p>
                    </>
                )}
                <Link to="/signin" className="mt-2 rounded bg-white/10 px-6 py-2 text-sm font-bold text-link hover:bg-white/20">
                    Sign in to CineDB
                </Link>
            </div>
        </section>
    );
};

export default WatchlistPrompt;

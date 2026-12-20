import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import Icon from '@/components/ui/Icon';
import Poster from '@/components/ui/Poster';
import { useWatchlist } from '@/hooks/useWatchlist';
import type { ITitle } from '@/services/api/features/titles';
import TrailerDialog from './TrailerDialog';

interface ITitleCardProps {
    item: ITitle;
    rank?: number;
}

const PREVIEW_DELAY_MS = 400;

const TitleCard = ({ item, rank }: ITitleCardProps) => {
    // ===== states and declarations =====
    const { has, toggle } = useWatchlist();
    const saved = has(item.id);
    const trailer = item.trailer;
    const [previewing, setPreviewing] = useState(false);
    const [trailerOpen, setTrailerOpen] = useState(false);
    const previewTimer = useRef<number | undefined>(undefined);

    // ===== effects =====
    useEffect(() => () => window.clearTimeout(previewTimer.current), []);

    // ===== handlers =====
    const startPreview = () => {
        if (!trailer) return;
        previewTimer.current = window.setTimeout(() => setPreviewing(true), PREVIEW_DELAY_MS);
    };

    const stopPreview = () => {
        window.clearTimeout(previewTimer.current);
        setPreviewing(false);
    };

    return (
        <>
            <article role="listitem" className="w-40 shrink-0 snap-start overflow-hidden rounded-lg bg-surface sm:w-44 md:w-48">
                <div className="relative" onMouseEnter={startPreview} onMouseLeave={stopPreview}>
                    <Link to={`/title/${item.id}`} aria-label={item.title}>
                        <Poster title="" hue={item.hue} src={item.image} />
                    </Link>
                    {trailer && previewing && (
                        <video
                            src={trailer.video}
                            muted
                            autoPlay
                            loop
                            playsInline
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                        />
                    )}
                    <button
                        type="button"
                        onClick={() => toggle(item.id)}
                        aria-pressed={saved}
                        aria-label={saved ? `Remove ${item.title} from watchlist` : `Add ${item.title} to watchlist`}
                        className="absolute start-0 top-0"
                    >
                        <Icon name="bookmark" size={40} className={saved ? 'text-accent' : 'text-black/70'} />
                        <Icon name={saved ? 'check' : 'plus'} size={18} className="absolute start-[11px] top-[7px] text-white" />
                    </button>
                </div>
                <div className="flex flex-col gap-1 p-3">
                    <div className="flex items-center gap-1 text-sm">
                        <Icon name="star" size={16} className="text-star" />
                        <span className="text-muted">{item.rating.toFixed(1)}</span>
                    </div>
                    <Link to={`/title/${item.id}`} className="line-clamp-2 min-h-10 text-base leading-5 hover:underline">
                        {rank ? `${rank}. ` : ''}{item.title}
                    </Link>
                    <button
                        type="button"
                        onClick={() => toggle(item.id)}
                        className="mt-1 flex items-center justify-center gap-1 rounded bg-white/10 py-1.5 text-sm font-medium text-link hover:bg-white/20"
                    >
                        <Icon name={saved ? 'check' : 'plus'} size={18} />
                        {saved ? 'Watchlisted' : 'Watchlist'}
                    </button>
                    {trailer ? (
                        <button
                            type="button"
                            onClick={() => setTrailerOpen(true)}
                            className="flex items-center justify-center gap-1 rounded py-1.5 text-sm font-medium hover:bg-white/10"
                        >
                            <Icon name="play" size={18} />
                            Trailer
                        </button>
                    ) : (
                        <Link to={`/title/${item.id}`} className="flex items-center justify-center gap-1 rounded py-1.5 text-sm font-medium hover:bg-white/10">
                            <Icon name="play" size={18} />
                            Trailer
                        </Link>
                    )}
                </div>
            </article>
            {trailer && trailerOpen && (
                <TrailerDialog
                    title={item.title}
                    videoTitle={trailer.title}
                    duration={trailer.duration}
                    src={trailer.video}
                    onClose={() => setTrailerOpen(false)}
                />
            )}
        </>
    );
};

export default TitleCard;

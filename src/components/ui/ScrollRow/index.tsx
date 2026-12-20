import { useRef, type ReactNode } from 'react';
import Icon from '@/components/ui/Icon';

interface IScrollRowProps {
    children: ReactNode;
    label: string;
}

const arrowClass =
    'absolute top-1/3 z-10 hidden h-16 w-10 -translate-y-1/2 items-center justify-center rounded bg-black/70 text-white opacity-0 ring-1 ring-white/30 transition group-hover/row:opacity-100 hover:bg-black md:flex';

/** Horizontal snap scroller with hover arrows (the CineDB "carousel" row). */
const ScrollRow = ({ children, label }: IScrollRowProps) => {
    const trackRef = useRef<HTMLDivElement>(null);

    const scrollByPage = (direction: 1 | -1) => {
        const track = trackRef.current;
        if (!track) return;
        track.scrollBy({ left: direction * track.clientWidth * 0.85, behavior: 'smooth' });
    };

    return (
        <div className="group/row relative">
            <button type="button" aria-label={`Previous ${label}`} onClick={() => scrollByPage(-1)} className={`${arrowClass} start-1`}>
                <Icon name="chevronLeft" size={32} />
            </button>
            <div
                ref={trackRef}
                role="list"
                aria-label={label}
                className="no-scrollbar flex snap-x gap-3 overflow-x-auto scroll-smooth pb-2"
            >
                {children}
            </div>
            <button type="button" aria-label={`Next ${label}`} onClick={() => scrollByPage(1)} className={`${arrowClass} end-1`}>
                <Icon name="chevronRight" size={32} />
            </button>
        </div>
    );
};

export default ScrollRow;

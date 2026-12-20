import type { ReactNode } from 'react';

interface IPosterProps {
    title: string;
    hue: number;
    /** Tailwind aspect utility, defaults to the 2:3 poster ratio. */
    aspect?: string;
    className?: string;
    children?: ReactNode;
}

/** Generated artwork (gradient + title) so the page needs no external images. */
const Poster = ({ title, hue, aspect = 'aspect-[2/3]', className = '', children }: IPosterProps) => (
    <div
        className={`relative flex items-end overflow-hidden ${aspect} ${className}`}
        style={{
            background: `radial-gradient(circle at 30% 20%, hsl(${hue} 70% 55% / 0.55), transparent 55%), linear-gradient(160deg, hsl(${hue} 55% 34%), hsl(${(hue + 50) % 360} 60% 10%))`,
        }}
    >
        <span className="line-clamp-3 p-3 text-sm leading-tight font-bold text-white/90 drop-shadow">
            {title}
        </span>
        {children}
    </div>
);

export default Poster;

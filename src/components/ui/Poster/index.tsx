import { useState, type ReactNode } from 'react';

interface IPosterProps {
    title: string;
    hue: number;
    /** Image path or URL. The gradient shows while it loads. */
    src?: string;
    /** Empty for decorative images (the visible title is rendered next to the poster). */
    alt?: string;
    /** Tailwind aspect utility, defaults to the 2:3 poster ratio. */
    aspect?: string;
    className?: string;
    /** Above-the-fold image: loaded eagerly instead of lazily. */
    priority?: boolean;
    children?: ReactNode;
}

const Poster = ({ title, hue, src, alt = '', aspect = 'aspect-[2/3]', className = '', priority = false, children }: IPosterProps) => {
    const [loaded, setLoaded] = useState(false);

    return (
        <div
            className={`relative flex items-end overflow-hidden ${aspect} ${className}`}
            style={{
                background: `radial-gradient(circle at 30% 20%, hsl(${hue} 70% 55% / 0.55), transparent 55%), linear-gradient(160deg, hsl(${hue} 55% 34%), hsl(${(hue + 50) % 360} 60% 10%))`,
            }}
        >
            {src && (
                <img
                    ref={(element) => {
                        // Cached images can finish before React attaches onLoad.
                        if (element?.complete) setLoaded(true);
                    }}
                    src={src}
                    alt={alt}
                    loading={priority ? 'eager' : 'lazy'}
                    fetchPriority={priority ? 'high' : 'auto'}
                    decoding="async"
                    onLoad={() => setLoaded(true)}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
                />
            )}
            {title && (
                <span className="relative line-clamp-3 w-full bg-gradient-to-t from-black/70 to-transparent p-3 pt-8 text-sm leading-tight font-bold text-white drop-shadow">
                    {title}
                </span>
            )}
            {children}
        </div>
    );
};

export default Poster;

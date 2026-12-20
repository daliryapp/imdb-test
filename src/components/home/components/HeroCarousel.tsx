import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import Icon from '@/components/ui/Icon';
import Poster from '@/components/ui/Poster';
import { useGetHeroSlides } from '@/services/api/features/titles';

const AUTO_ADVANCE_MS = 7000;

const HeroCarousel = () => {
    // ===== states and declarations =====
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);

    // ===== services =====
    const { data: slides } = useGetHeroSlides();

    // ===== effects =====
    useEffect(() => {
        if (paused) return;
        const timer = setInterval(() => setIndex((current) => (current + 1) % slides.length), AUTO_ADVANCE_MS);
        return () => clearInterval(timer);
    }, [paused, slides.length]);

    // ===== handlers =====
    const go = (step: number) => setIndex((current) => (current + step + slides.length) % slides.length);

    const slide = slides[index];
    const upNext = [1, 2, 3].map((offset) => slides[(index + offset) % slides.length]);

    return (
        <section
            aria-roledescription="carousel"
            aria-label="Featured trailers"
            className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            <div className="relative overflow-hidden rounded-lg bg-surface">
                <Poster title="" hue={slide.hue} aspect="aspect-video" className="transition-colors duration-500" />
                <button type="button" onClick={() => go(-1)} aria-label="Previous slide" className="absolute start-2 top-1/2 flex h-20 w-10 -translate-y-1/2 items-center justify-center rounded bg-black/60 hover:bg-black/80">
                    <Icon name="chevronLeft" size={36} />
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next slide" className="absolute end-2 top-1/2 flex h-20 w-10 -translate-y-1/2 items-center justify-center rounded bg-black/60 hover:bg-black/80">
                    <Icon name="chevronRight" size={36} />
                </button>
                <div className="absolute inset-x-0 bottom-0 flex items-end gap-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 pt-16">
                    <Poster title={slide.title} hue={slide.hue} className="hidden w-28 shrink-0 rounded sm:flex" />
                    <Link to="/find?q=trailers" className="group flex min-w-0 items-center gap-3">
                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-white bg-black/50 group-hover:border-accent group-hover:text-accent sm:h-16 sm:w-16">
                            <Icon name="play" size={36} />
                        </span>
                        <span className="min-w-0">
                            <span className="block truncate text-xl font-bold sm:text-3xl">{slide.title}</span>
                            <span className="block text-sm text-white/80 sm:text-base">
                                {slide.tagline} <span className="ms-2 text-muted">{slide.duration}</span>
                            </span>
                        </span>
                    </Link>
                </div>
            </div>
            <aside aria-label="Up next" className="hidden lg:block">
                <h2 className="mb-3 text-xl font-bold">Up next</h2>
                <ul className="space-y-3">
                    {upNext.map((item) => (
                        <li key={item.id}>
                            <button
                                type="button"
                                onClick={() => setIndex(slides.findIndex((entry) => entry.id === item.id))}
                                className="flex w-full items-start gap-3 rounded text-start hover:bg-white/5"
                            >
                                <Poster title="" hue={item.hue} aspect="aspect-[2/3]" className="w-20 shrink-0 rounded" />
                                <span className="flex flex-col gap-1">
                                    <span className="flex items-center gap-2 text-sm text-muted">
                                        <Icon name="play" size={28} className="rounded-full border border-white p-1 text-white" />
                                        {item.duration}
                                    </span>
                                    <span className="text-base font-medium">{item.title}</span>
                                    <span className="text-sm text-muted">{item.tagline}</span>
                                </span>
                            </button>
                        </li>
                    ))}
                </ul>
                <Link to="/find?q=trailers" className="mt-4 inline-flex items-center gap-1 text-base font-bold hover:text-accent">
                    Browse trailers <Icon name="chevronRight" size={22} />
                </Link>
            </aside>
        </section>
    );
};

export default HeroCarousel;

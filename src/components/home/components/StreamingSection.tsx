import { Suspense, useState, useTransition } from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import type { TitleSection } from '@/services/api/features/titles';
import RowSkeleton from './RowSkeleton';
import TitleRow from './TitleRow';

const tabs: { section: TitleSection; label: string }[] = [
    { section: 'streaming-popular', label: 'Popular' },
    { section: 'streaming-netflix', label: 'Netflix' },
    { section: 'streaming-prime', label: 'Prime Video' },
    { section: 'streaming-max', label: 'Max' },
];

const StreamingSection = () => {
    const [active, setActive] = useState<TitleSection>('streaming-popular');
    const [isPending, startTransition] = useTransition();

    // Transition keeps the current row on screen until the next tab has loaded.
    const handleTab = (section: TitleSection) => startTransition(() => setActive(section));

    return (
        <section aria-label="What to watch on streaming">
            <SectionHeading title="Streaming" subtitle="Movies and TV shows streaming now" to="/find?q=streaming" />
            <div role="tablist" className="mb-4 flex flex-wrap gap-2">
                {tabs.map(({ section, label }) => (
                    <button
                        key={section}
                        type="button"
                        role="tab"
                        aria-selected={active === section}
                        onClick={() => handleTab(section)}
                        className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                            active === section ? 'border-accent bg-accent text-black' : 'border-white/30 hover:bg-white/10'
                        }`}
                    >
                        {label}
                    </button>
                ))}
            </div>
            <div className={isPending ? 'opacity-60 transition-opacity' : 'transition-opacity'}>
                <Suspense fallback={<RowSkeleton />}>
                    <TitleRow section={active} label={`Streaming ${active}`} />
                </Suspense>
            </div>
        </section>
    );
};

export default StreamingSection;

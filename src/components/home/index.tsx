import { Suspense } from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import BornToday from './components/BornToday';
import FeaturedToday from './components/FeaturedToday';
import HeroCarousel from './components/HeroCarousel';
import RowSkeleton from './components/RowSkeleton';
import StreamingSection from './components/StreamingSection';
import TitleRow from './components/TitleRow';
import TrendingNews from './components/TrendingNews';
import WatchlistPrompt from './components/WatchlistPrompt';

const blockSkeleton = (height: string) => <div className={`${height} animate-pulse rounded-lg bg-surface`} aria-busy="true" />;

const Home = () => (
    <div className="mx-auto flex max-w-[1280px] flex-col gap-12 px-4 py-6">
        <Suspense fallback={blockSkeleton('aspect-video lg:h-[420px]')}>
            <HeroCarousel />
        </Suspense>

        <Suspense fallback={blockSkeleton('h-64')}>
            <FeaturedToday />
        </Suspense>

        <section aria-label="What to watch" className="flex flex-col gap-12">
            <SectionHeading title="What to watch" to="/find?q=what to watch" subtitle="Get more recommendations" />
            <WatchlistPrompt />

            <div>
                <SectionHeading title="Top picks" subtitle="TV shows and movies just for you" />
                <Suspense fallback={<RowSkeleton />}>
                    <TitleRow section="top-picks" label="Top picks" />
                </Suspense>
            </div>

            <div>
                <SectionHeading title="Fan favorites" subtitle="This week's top TV and movies" />
                <Suspense fallback={<RowSkeleton />}>
                    <TitleRow section="fan-favorites" label="Fan favorites" />
                </Suspense>
            </div>

            <StreamingSection />

            <div>
                <SectionHeading title="In theaters" subtitle="Showtimes near you" to="/find?q=in theaters" />
                <Suspense fallback={<RowSkeleton />}>
                    <TitleRow section="in-theaters" label="In theaters" />
                </Suspense>
            </div>
        </section>

        <section aria-label="Top 10 on CineDB this week">
            <SectionHeading title="Top 10 on CineDB this week" subtitle="The week's most popular movies and TV shows" />
            <Suspense fallback={<RowSkeleton />}>
                <TitleRow section="top-10" label="Top 10 on CineDB this week" ranked />
            </Suspense>
        </section>

        <Suspense fallback={blockSkeleton('h-56')}>
            <BornToday />
        </Suspense>

        <section aria-label="Editor's picks">
            <SectionHeading title="Editor's picks" subtitle="Hand-picked by the CineDB editors" />
            <Suspense fallback={<RowSkeleton />}>
                <TitleRow section="editors-picks" label="Editor's picks" />
            </Suspense>
        </section>

        <Suspense fallback={blockSkeleton('h-80')}>
            <TrendingNews />
        </Suspense>
    </div>
);

export default Home;

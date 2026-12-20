import { Link } from 'react-router';
import Icon from '@/components/ui/Icon';
import ScrollRow from '@/components/ui/ScrollRow';
import SectionHeading from '@/components/ui/SectionHeading';
import { useGetBornToday } from '@/services/api/features/titles';

const BornToday = () => {
    const { data } = useGetBornToday();

    return (
        <section aria-label="Born today">
            <SectionHeading title="Born today" subtitle="Most popular celebrities born today" to="/find?q=born today" />
            <ScrollRow label="Born today">
                {data.map((person) => (
                    <Link
                        key={person.id}
                        role="listitem"
                        to={`/find?q=${encodeURIComponent(person.name)}`}
                        className="group flex w-36 shrink-0 snap-start flex-col items-center gap-2 text-center sm:w-40"
                    >
                        <span
                            className="flex h-32 w-32 items-center justify-center rounded-full ring-2 ring-transparent transition group-hover:ring-accent sm:h-36 sm:w-36"
                            style={{ background: `linear-gradient(150deg, hsl(${person.hue} 55% 40%), hsl(${(person.hue + 60) % 360} 60% 15%))` }}
                        >
                            <Icon name="person" size={64} className="text-white/60" />
                        </span>
                        <span className="text-base font-medium group-hover:underline">{person.name}</span>
                        <span className="text-sm text-muted">{person.age} · {person.role}</span>
                    </Link>
                ))}
            </ScrollRow>
        </section>
    );
};

export default BornToday;

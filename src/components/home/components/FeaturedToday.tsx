import { Link } from 'react-router';
import Icon from '@/components/ui/Icon';
import Poster from '@/components/ui/Poster';
import SectionHeading from '@/components/ui/SectionHeading';
import { useGetFeaturedToday } from '@/services/api/features/titles';

const FeaturedToday = () => {
    const { data } = useGetFeaturedToday();

    return (
        <section aria-label="Featured today">
            <SectionHeading title="Featured today" />
            <ul className="grid gap-4 md:grid-cols-3">
                {data.map((card) => (
                    <li key={card.id}>
                        <Link to={`/find?q=${encodeURIComponent(card.title)}`} className="group block overflow-hidden rounded-lg bg-surface">
                            <Poster title="" hue={card.hue} src={card.image} aspect="aspect-video" className="transition group-hover:brightness-110" />
                            <div className="p-4">
                                <h3 className="text-lg leading-6 font-bold">{card.title}</h3>
                                <p className="mt-1 flex items-center gap-1 text-sm font-medium text-link">
                                    {card.subtitle} <Icon name="chevronRight" size={16} />
                                </p>
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default FeaturedToday;

import { Link } from 'react-router';
import Poster from '@/components/ui/Poster';
import SectionHeading from '@/components/ui/SectionHeading';
import { useGetTrendingNews } from '@/services/api/features/titles';

const TrendingNews = () => {
    const { data } = useGetTrendingNews();
    const [lead, ...rest] = data;

    return (
        <section aria-label="Top news">
            <SectionHeading title="Top news" to="/find?q=news" />
            <div className="grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
                <Link to="/find?q=news" className="group block overflow-hidden rounded-lg bg-surface">
                    <Poster title="" hue={lead.hue} src={lead.image} aspect="aspect-video" />
                    <div className="p-4">
                        <h3 className="text-xl leading-7 font-bold group-hover:underline">{lead.headline}</h3>
                        <p className="mt-1 text-sm text-muted">{lead.time} · {lead.source}</p>
                    </div>
                </Link>
                <ul className="divide-y divide-white/10 rounded-lg bg-surface">
                    {rest.map((item) => (
                        <li key={item.id}>
                            <Link to="/find?q=news" className="flex gap-3 p-4 hover:bg-white/5">
                                <Poster title="" hue={item.hue} src={item.image} aspect="aspect-square" className="w-16 shrink-0 rounded" />
                                <span>
                                    <span className="block text-base leading-5 font-medium">{item.headline}</span>
                                    <span className="mt-1 block text-xs text-muted">{item.time} · {item.source}</span>
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default TrendingNews;

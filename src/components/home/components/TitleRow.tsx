import ScrollRow from '@/components/ui/ScrollRow';
import { useGetTitleList, type TitleSection } from '@/services/api/features/titles';
import TitleCard from './TitleCard';

interface ITitleRowProps {
    section: TitleSection;
    label: string;
    ranked?: boolean;
}

/** Suspends while the list loads; wrap in <Suspense> with a RowSkeleton fallback. */
const TitleRow = ({ section, label, ranked = false }: ITitleRowProps) => {
    const { data } = useGetTitleList(section);

    return (
        <ScrollRow label={label}>
            {data.map((item, index) => (
                <TitleCard key={item.id} item={item} rank={ranked ? index + 1 : undefined} />
            ))}
        </ScrollRow>
    );
};

export default TitleRow;

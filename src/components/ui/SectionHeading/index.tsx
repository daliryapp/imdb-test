import type { ReactNode } from 'react';
import { Link } from 'react-router';
import Icon from '@/components/ui/Icon';

interface ISectionHeadingProps {
    title: string;
    subtitle?: string;
    to?: string;
    action?: ReactNode;
}

const SectionHeading = ({ title, subtitle, to, action }: ISectionHeadingProps) => {
    const heading = (
        <h2 className="flex items-center gap-1 text-2xl font-bold text-white">
            {title}
            {to && <Icon name="chevronRight" size={28} className="text-white" />}
        </h2>
    );
    return (
        <div className="mb-4 flex items-end justify-between gap-4 border-s-4 border-accent ps-3">
            <div>
                {to ? (
                    <Link to={to} className="hover:text-accent">
                        {heading}
                    </Link>
                ) : (
                    heading
                )}
                {subtitle && <p className="mt-0.5 text-sm text-muted">{subtitle}</p>}
            </div>
            {action}
        </div>
    );
};

export default SectionHeading;

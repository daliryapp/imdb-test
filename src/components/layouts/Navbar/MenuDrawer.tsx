import { useEffect } from 'react';
import { Link } from 'react-router';
import Icon from '@/components/ui/Icon';
import { menuGroups } from './menuGroups';

interface IMenuDrawerProps {
    open: boolean;
    onClose: () => void;
}

const MenuDrawer = ({ open, onClose }: IMenuDrawerProps) => {
    useEffect(() => {
        if (!open) return;
        const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
        document.addEventListener('keydown', onKeyDown);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKeyDown);
            document.body.style.overflow = '';
        };
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80" role="dialog" aria-modal="true" aria-label="Site menu">
            <div className="mx-auto mt-0 min-h-full max-w-[1280px] bg-nav px-6 pb-12 pt-4 md:mt-6 md:min-h-0 md:rounded-lg">
                <div className="mb-6 flex items-center justify-between">
                    <span className="flex h-8 w-16 items-center justify-center rounded-[3px] bg-accent text-[22px] font-black text-black">CineDB</span>
                    <button type="button" onClick={onClose} aria-label="Close menu" className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium hover:bg-white/10">
                        Close <Icon name="close" size={20} />
                    </button>
                </div>
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {menuGroups.map((group) => (
                        <section key={group.title}>
                            <h3 className="mb-3 border-s-4 border-accent ps-3 text-lg font-bold">{group.title}</h3>
                            <ul className="space-y-2">
                                {group.items.map((item) => (
                                    <li key={item}>
                                        <Link to={`/find?q=${encodeURIComponent(item)}`} onClick={onClose} className="text-sm text-muted hover:text-white hover:underline">
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MenuDrawer;

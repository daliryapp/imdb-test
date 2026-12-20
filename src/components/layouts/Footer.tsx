import { Link } from 'react-router';
import Icon, { type IconName } from '@/components/ui/Icon';

const socials: { icon: IconName; label: string }[] = [
    { icon: 'tiktok', label: 'TikTok' },
    { icon: 'instagram', label: 'Instagram' },
    { icon: 'x', label: 'X' },
    { icon: 'youtube', label: 'YouTube' },
    { icon: 'facebook', label: 'Facebook' },
];

const footerLinks = [
    'Get the App', 'Help', 'Site Index', 'CineDB Plus', 'Box Office', 'Data Licensing',
    'Press', 'Advertising', 'Jobs', 'Conditions of Use', 'Privacy Policy', 'Privacy Choices',
];

const Footer = () => (
    <footer className="mt-16 bg-footer px-4 py-10 text-center">
        <p className="mb-4 text-lg font-bold">Follow CineDB on social</p>
        <ul className="mb-8 flex flex-wrap items-center justify-center gap-6">
            {socials.map(({ icon, label }) => (
                <li key={label}>
                    <a href="#" aria-label={label} className="text-white hover:text-accent">
                        <Icon name={icon} size={28} />
                    </a>
                </li>
            ))}
        </ul>
        <ul className="mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-white">
            {footerLinks.map((label) => (
                <li key={label}>
                    <Link to={`/find?q=${encodeURIComponent(label)}`} className="hover:underline">
                        {label}
                    </Link>
                </li>
            ))}
        </ul>
        <p className="text-xs text-muted">© 2026 CineDB — a student project built with React.</p>
    </footer>
);

export default Footer;

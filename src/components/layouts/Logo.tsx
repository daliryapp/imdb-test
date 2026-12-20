import { Link } from 'react-router';

const Logo = () => (
    <Link
        to="/"
        aria-label="CineDB home"
        className="flex h-8 w-16 items-center justify-center rounded-[3px] bg-accent text-[22px] leading-none font-black tracking-tight text-black"
    >
        CineDB
    </Link>
);

export default Logo;

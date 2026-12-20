import { useEffect } from 'react';
import Home from '@/components/home';

const HomePage = () => {
    useEffect(() => {
        document.title = 'CineDB: Ratings, Reviews, and Where to Watch the Best Movies & TV Shows';
    }, []);
    return <Home />;
};

export default HomePage;

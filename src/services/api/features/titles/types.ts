export type TitleKind = 'movie' | 'tv';

export interface ITitle {
    id: string;
    title: string;
    year: number;
    rating: number;
    kind: TitleKind;
    runtime: string;
    hue: number;
}

export interface IHeroSlide {
    id: string;
    title: string;
    tagline: string;
    duration: string;
    hue: number;
}

export interface IFeaturedCard {
    id: string;
    title: string;
    subtitle: string;
    hue: number;
}

export interface IPerson {
    id: string;
    name: string;
    role: string;
    age: number;
    hue: number;
}

export interface INewsItem {
    id: string;
    headline: string;
    source: string;
    time: string;
    hue: number;
}

export type TitleSection =
    | 'top-picks'
    | 'fan-favorites'
    | 'in-theaters'
    | 'top-10'
    | 'editors-picks'
    | 'streaming-popular'
    | 'streaming-netflix'
    | 'streaming-prime'
    | 'streaming-max';

export interface ITitleSection {
    id: TitleSection;
    items: ITitle[];
}

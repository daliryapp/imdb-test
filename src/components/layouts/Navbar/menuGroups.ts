export interface IMenuGroup {
    title: string;
    items: string[];
}

export const menuGroups: IMenuGroup[] = [
    { title: 'Movies', items: ['Release Calendar', 'Top 250 Movies', 'Most Popular Movies', 'Browse Movies by Genre', 'Top Box Office', 'Showtimes & Tickets', 'Movie News', 'Coming Soon'] },
    { title: 'TV Shows', items: ["What's on TV & Streaming", 'Top 250 TV Shows', 'Most Popular TV Shows', 'Browse TV Shows by Genre', 'TV News'] },
    { title: 'Watch', items: ['What to Watch', 'Latest Trailers', 'Originals', 'Staff Picks', 'Podcasts'] },
    { title: 'Awards & Events', items: ['Oscars', 'Emmys', 'Golden Globes', 'Critics Awards', 'Awards Central', 'Festival Central', 'All Events'] },
    { title: 'Celebs', items: ['Born Today', 'Most Popular Celebs', 'Celebrity News'] },
    { title: 'Community', items: ['Help Center', 'Contributor Zone', 'Polls'] },
];

export const searchCategories = ['All', 'Titles', 'TV Episodes', 'Celebs', 'Companies', 'Keywords'];

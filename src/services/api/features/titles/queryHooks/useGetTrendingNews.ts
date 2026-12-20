import { useSuspenseQuery } from '@tanstack/react-query';
import { getData } from '@/services/api';
import type { ISuccessResponse } from '@/types/globalTypes';
import type { INewsItem } from '../types';

export const E_TrendingNews = 'news';

type ResponseType = ISuccessResponse<INewsItem[]>;

const getTrendingNewsService = (): Promise<ResponseType> => getData<INewsItem[]>(E_TrendingNews);

export const useGetTrendingNews = () => {
    const { data } = useSuspenseQuery({
        queryKey: [E_TrendingNews],
        queryFn: getTrendingNewsService,
        staleTime: 5 * 60 * 1000,
    });
    return { data: data.data };
};

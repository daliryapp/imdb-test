import { useQuery } from '@tanstack/react-query';
import { getData } from '@/services/api';
import type { ISuccessResponse } from '@/types/globalTypes';
import type { ITitle } from '../types';

export const E_SearchTitles = 'titles';

type ResponseType = ISuccessResponse<ITitle[]>;

const searchTitlesService = (term: string): Promise<ResponseType> =>
    getData<ITitle[]>(`${E_SearchTitles}?title:contains=${encodeURIComponent(term)}`);

export const useSearchTitles = (term: string) => {
    const { data, isFetching } = useQuery({
        queryKey: [E_SearchTitles, term],
        queryFn: () => searchTitlesService(term),
        enabled: term.length >= 2,
    });
    return { data: (data?.data ?? []).slice(0, 6), isLoading: isFetching };
};

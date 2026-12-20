import { useSuspenseQuery } from '@tanstack/react-query';
import { getData } from '@/services/api';
import type { ISuccessResponse } from '@/types/globalTypes';
import type { IFeaturedCard } from '../types';

export const E_FeaturedToday = 'featuredToday';

type ResponseType = ISuccessResponse<IFeaturedCard[]>;

const getFeaturedTodayService = (): Promise<ResponseType> => getData<IFeaturedCard[]>(E_FeaturedToday);

export const useGetFeaturedToday = () => {
    const { data } = useSuspenseQuery({
        queryKey: [E_FeaturedToday],
        queryFn: getFeaturedTodayService,
        staleTime: 5 * 60 * 1000,
    });
    return { data: data.data };
};

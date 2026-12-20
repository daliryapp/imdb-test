import { useSuspenseQuery } from '@tanstack/react-query';
import { getData } from '@/services/api';
import type { ISuccessResponse } from '@/types/globalTypes';
import type { IPerson } from '../types';

export const E_BornToday = 'bornToday';

type ResponseType = ISuccessResponse<IPerson[]>;

const getBornTodayService = (): Promise<ResponseType> => getData<IPerson[]>(E_BornToday);

export const useGetBornToday = () => {
    const { data } = useSuspenseQuery({
        queryKey: [E_BornToday],
        queryFn: getBornTodayService,
        staleTime: 5 * 60 * 1000,
    });
    return { data: data.data };
};

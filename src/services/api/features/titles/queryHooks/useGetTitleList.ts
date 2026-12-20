import { useSuspenseQuery } from '@tanstack/react-query';
import { getData } from '@/services/api';
import type { ISuccessResponse } from '@/types/globalTypes';
import type { ITitleSection, TitleSection } from '../types';

export const E_GetTitleList = 'titleSections';

type ResponseType = ISuccessResponse<ITitleSection>;

const getTitleListService = (section: TitleSection): Promise<ResponseType> =>
    getData<ITitleSection>(`${E_GetTitleList}/${section}`);

export const useGetTitleList = (section: TitleSection) => {
    const { data } = useSuspenseQuery({
        queryKey: [E_GetTitleList, section],
        queryFn: () => getTitleListService(section),
        staleTime: 5 * 60 * 1000,
    });
    return { data: data.data.items };
};

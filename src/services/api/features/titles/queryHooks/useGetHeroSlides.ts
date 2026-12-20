import { useSuspenseQuery } from '@tanstack/react-query';
import { getData } from '@/services/api';
import type { ISuccessResponse } from '@/types/globalTypes';
import type { IHeroSlide } from '../types';

export const E_HeroSlides = 'heroSlides';

type ResponseType = ISuccessResponse<IHeroSlide[]>;

const getHeroSlidesService = (): Promise<ResponseType> => getData<IHeroSlide[]>(E_HeroSlides);

export const useGetHeroSlides = () => {
    const { data } = useSuspenseQuery({
        queryKey: [E_HeroSlides],
        queryFn: getHeroSlidesService,
        staleTime: 5 * 60 * 1000,
    });
    return { data: data.data };
};

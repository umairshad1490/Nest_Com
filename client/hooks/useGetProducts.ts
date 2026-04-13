import axiosInstance from '@/lib/axiosInstance';
import { useInfiniteQuery } from '@tanstack/react-query';

interface Product {
    id: string;
    name: string;
    price: number;
    images: string[];
    category: {
        name: string;
        slug: string;
    };
}

interface ProductsResponse {
    data: Product[];
    meta: {
        total: number;
        page: number;
        lastPage: number;
        hasNextPage: boolean;
    };
}

interface FilterParams {
    category?: string;
    search?: string;
    limit?: number;
}

export const useGetProducts = (filters: FilterParams = {}) => {
    const { category, search, limit = 10 } = filters;

    return useInfiniteQuery<ProductsResponse>({
        queryKey: ['products', category, search],
        queryFn: async ({ pageParam = 1 }) => {
            const params = new URLSearchParams({
                page: String(pageParam),
                limit: String(limit),
                ...(category && { category }),
                ...(search && { search }),
            });

            const response = await axiosInstance.get(`/product?${params.toString()}`);
            console.log("response of geeting all products", response)
            return response.data
        },
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
            if (lastPage.meta.hasNextPage) {
                return lastPage.meta.page + 1;
            }
            return undefined;
        },
        staleTime: 1000 * 60 * 5,
    });
};
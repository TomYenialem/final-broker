import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { authApiClient } from "@/lib/authApiClient";

export interface CarListingFilters {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
  make?: string;
  model?: string;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
}

export interface CarListing {
  id: string;
  title: string;
  category: "CAR";
  price: number;
  currency: string;
  status: string;
  isFeatured: boolean;
  createdAt: string;
  images: string[];
  province: string;
  municipality?: string;
  user?: {
    firstName: string;
    lastName: string;
  };
}

export const carListingsKeys = {
  all: ["car-listings"] as const,
  lists: () => [...carListingsKeys.all, "list"] as const,
  list: (filters: CarListingFilters) =>
    [...carListingsKeys.lists(), filters] as const,
  detail: (id: string) => [...carListingsKeys.all, "detail", id] as const,
};

export const useCarListings = (filters: CarListingFilters) => {
  return useQuery({
    queryKey: carListingsKeys.list(filters),
    queryFn: async () => {
      const params = new URLSearchParams();

      if (filters.page) params.append("page", filters.page.toString());
      if (filters.limit) params.append("limit", filters.limit.toString());
      if (filters.status) params.append("status", filters.status);
      if (filters.search) params.append("search", filters.search);
      if (filters.make) params.append("make", filters.make);
      if (filters.model) params.append("model", filters.model);
      if (filters.minPrice)
        params.append("minPrice", filters.minPrice.toString());
      if (filters.maxPrice)
        params.append("maxPrice", filters.maxPrice.toString());
      if (filters.minYear) params.append("minYear", filters.minYear.toString());
      if (filters.maxYear) params.append("maxYear", filters.maxYear.toString());

      const url = `/car-listings?${params.toString()}`;
      console.log("📡 Fetching car listings:", url);

      const response = await authApiClient.get(url);

      // Transform backend response to match expected structure
      const transformedData = {
        data: response.data.listings || [],
        meta: response.data.pagination || {},
      };

      console.log(
        "✅ Car listings retrieved:",
        transformedData.meta,
        "Count:",
        transformedData.data.length
      );
      return transformedData;
    },
  });
};

export const useDeleteCarListing = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      console.log("🗑️ Deleting car listing:", id);
      const response = await authApiClient.delete(`/car-listings/${id}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: carListingsKeys.lists() });
      console.log("✅ Car listing deleted successfully");
    },
  });
};

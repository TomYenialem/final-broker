import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { authApiClient } from "@/lib/authApiClient";

export interface HouseListing {
  id: string;
  title: string;
  category: "HOUSE";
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

export interface HouseListingFilters {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
}

export const houseListingsKeys = {
  all: ["house-listings"] as const,
  lists: () => [...houseListingsKeys.all, "list"] as const,
  list: (filters: HouseListingFilters) =>
    [...houseListingsKeys.lists(), filters] as const,
  detail: (id: string) => [...houseListingsKeys.all, "detail", id] as const,
};

export const useHouseListings = (filters: HouseListingFilters) => {
  return useQuery({
    queryKey: houseListingsKeys.list(filters),
    queryFn: async () => {
      const params = new URLSearchParams();

      if (filters.page) params.append("page", filters.page.toString());
      if (filters.limit) params.append("limit", filters.limit.toString());
      if (filters.status) params.append("status", filters.status);
      if (filters.search) params.append("search", filters.search);
      if (filters.minPrice)
        params.append("minPrice", filters.minPrice.toString());
      if (filters.maxPrice)
        params.append("maxPrice", filters.maxPrice.toString());
      if (filters.bedrooms)
        params.append("bedrooms", filters.bedrooms.toString());
      if (filters.bathrooms)
        params.append("bathrooms", filters.bathrooms.toString());

      const url = `/house-listings?${params.toString()}`;
      console.log("📡 Fetching house listings:", url);

      const response = await authApiClient.get(url);

      // Transform backend response to match expected structure
      const transformedData = {
        data: response.data.listings || [],
        meta: response.data.pagination || {},
      };

      console.log(
        "✅ House listings retrieved:",
        transformedData.meta,
        "Count:",
        transformedData.data.length
      );
      return transformedData;
    },
  });
};

export const useDeleteHouseListing = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      console.log("🗑️ Deleting house listing:", id);
      const response = await authApiClient.delete(`/house-listings/${id}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: houseListingsKeys.lists() });
      console.log("✅ House listing deleted successfully");
    },
  });
};

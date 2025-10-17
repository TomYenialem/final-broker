import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { authApiClient } from "@/lib/authApiClient";

export interface LandListing {
  id: string;
  title: string;
  category: "LAND";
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

export interface LandListingFilters {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  minArea?: number;
  maxArea?: number;
}

export const landListingsKeys = {
  all: ["land-listings"] as const,
  lists: () => [...landListingsKeys.all, "list"] as const,
  list: (filters: LandListingFilters) =>
    [...landListingsKeys.lists(), filters] as const,
  detail: (id: string) => [...landListingsKeys.all, "detail", id] as const,
};

export const useLandListings = (filters: LandListingFilters) => {
  return useQuery({
    queryKey: landListingsKeys.list(filters),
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
      if (filters.minArea) params.append("minArea", filters.minArea.toString());
      if (filters.maxArea) params.append("maxArea", filters.maxArea.toString());

      const url = `/land-listings?${params.toString()}`;
      console.log("📡 Fetching land listings:", url);

      const response = await authApiClient.get(url);

      // Transform backend response to match expected structure
      const transformedData = {
        data: response.data.listings || [],
        meta: response.data.pagination || {},
      };

      console.log(
        "✅ Land listings retrieved:",
        transformedData.meta,
        "Count:",
        transformedData.data.length
      );
      return transformedData;
    },
  });
};

export const useDeleteLandListing = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      console.log("🗑️ Deleting land listing:", id);
      const response = await authApiClient.delete(`/land-listings/${id}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: landListingsKeys.lists() });
      console.log("✅ Land listing deleted successfully");
    },
  });
};

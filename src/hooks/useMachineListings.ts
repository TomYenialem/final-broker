import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { authApiClient } from "@/lib/authApiClient";

export interface MachineListing {
  id: string;
  title: string;
  category: "MACHINE";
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

export interface MachineListingFilters {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  machineType?: string;
}

export const machineListingsKeys = {
  all: ["machine-listings"] as const,
  lists: () => [...machineListingsKeys.all, "list"] as const,
  list: (filters: MachineListingFilters) =>
    [...machineListingsKeys.lists(), filters] as const,
  detail: (id: string) => [...machineListingsKeys.all, "detail", id] as const,
};

export const useMachineListings = (filters: MachineListingFilters) => {
  return useQuery({
    queryKey: machineListingsKeys.list(filters),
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
      if (filters.machineType)
        params.append("machineType", filters.machineType);

      const url = `/machine-listings?${params.toString()}`;
      console.log("📡 Fetching machine listings:", url);

      const response = await authApiClient.get(url);

      // Transform backend response to match expected structure
      const transformedData = {
        data: response.data.listings || [],
        meta: response.data.pagination || {},
      };

      console.log(
        "✅ Machine listings retrieved:",
        transformedData.meta,
        "Count:",
        transformedData.data.length
      );
      return transformedData;
    },
  });
};

export const useDeleteMachineListing = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      console.log("🗑️ Deleting machine listing:", id);
      const response = await authApiClient.delete(`/machine-listings/${id}`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: machineListingsKeys.lists() });
      console.log("✅ Machine listing deleted successfully");
    },
  });
};

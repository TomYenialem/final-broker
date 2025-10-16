import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authApiClient } from "@/lib/authApiClient";

// Types
interface ListingFilters {
  page?: number;
  limit?: number;
  category?: string;
  status?: string;
  search?: string;
}

interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  status: string;
  category: string;
  province: string;
  municipality?: string;
  images: string[];
  createdAt: string;
  user?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
}

interface ListingsResponse {
  data: Listing[];
  meta: {
    total: number; 
    page: number;
    limit: number;
    totalPages: number;
  };
}

// Query keys
export const listingsKeys = {
  all: ["listings"] as const,
  lists: () => [...listingsKeys.all, "list"] as const,
  list: (filters: ListingFilters) =>
    [...listingsKeys.lists(), filters] as const,
};

// Hook to fetch all listings (for admin dashboard)
export const useAllListings = (filters: ListingFilters) => {
  return useQuery({
    queryKey: listingsKeys.list(filters),
    queryFn: async () => {
      try {
        const params = new URLSearchParams();

        if (filters.page) params.append("page", filters.page.toString());
        if (filters.limit) params.append("limit", filters.limit.toString());
        if (filters.category) params.append("category", filters.category);
        if (filters.status) params.append("status", filters.status);
        if (filters.search) params.append("search", filters.search);

        const url = `/listings/all?${params.toString()}`;
        console.log("Fetching listings from:", url);

        const response = await authApiClient.get<ListingsResponse>(url);
        console.log("Listings response:", response.data);
        return response.data;
      } catch (error: any) {
        console.error("Error fetching listings:", error);
        console.error("Error response:", error.response?.data);
        console.error("Error status:", error.response?.status);
        throw error;
      }
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 1,
  });
};

// Hook to delete a listing
export const useDeleteListing = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, category }: { id: string; category: string }) => {
      const categoryEndpoint = `${category.toLowerCase()}-listings`;
      const response = await authApiClient.delete(`/${categoryEndpoint}/${id}`);
      return response.data;
    },
    onSuccess: () => {
      // Invalidate all listing queries to refetch
      queryClient.invalidateQueries({ queryKey: listingsKeys.all });
    },
  });
};







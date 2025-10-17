import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/authApiClient";

// Types
export interface ListingFilters {
  page?: number;
  limit?: number;
  category?: string;
  status?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  province?: string;
  sort?: string;
}

export interface Listing {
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
  // Category-specific details
  carDetails?: any;
  houseDetails?: any;
  landDetails?: any;
  machineDetails?: any;
}

export interface ListingsResponse {
  data: Listing[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// Query keys
export const publicListingsKeys = {
  all: ["public-listings"] as const,
  lists: () => [...publicListingsKeys.all, "list"] as const,
  list: (filters: ListingFilters) =>
    [...publicListingsKeys.lists(), filters] as const,
};

// Hook to fetch public listings (for home page)
export const usePublicListings = (filters: ListingFilters) => {
  return useQuery({
    queryKey: publicListingsKeys.list(filters),
    queryFn: async () => {
      try {
        const params = new URLSearchParams();

        if (filters.page) params.append("page", filters.page.toString());
        if (filters.limit) params.append("limit", filters.limit.toString());
        if (filters.category) params.append("category", filters.category);
        if (filters.status) params.append("status", filters.status);
        if (filters.search) params.append("search", filters.search);
        if (filters.minPrice)
          params.append("minPrice", filters.minPrice.toString());
        if (filters.maxPrice)
          params.append("maxPrice", filters.maxPrice.toString());
        if (filters.province) params.append("province", filters.province);
        if (filters.sort) params.append("sort", filters.sort);

        const url = `/listings/public?${params.toString()}`;
        
        // Enhanced logging to track API calls
        console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
        console.log("📡 API REQUEST INITIATED");
        console.log("URL:", url);
        console.log("Filters:", filters);
        console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

        const response = await apiClient.get<ListingsResponse>(url);
        
        console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
        console.log("✅ API RESPONSE RECEIVED");
        console.log("Total listings:", response.data.meta.total);
        console.log("Current page:", response.data.meta.page);
        console.log("Items per page:", response.data.meta.limit);
        console.log("Total pages:", response.data.meta.totalPages);
        console.log("Listings count:", response.data.data.length);
        console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
        
        return response.data;
      } catch (error: any) {
        console.error("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
        console.error("❌ API ERROR");
        console.error("Error:", error.message);
        console.error("Response data:", error.response?.data);
        console.error("Status:", error.response?.status);
        console.error("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
        throw error;
      }
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 1,
  });
};




import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/authApiClient";

// Types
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
  neighborhood?: string;
  images: string[];
  videos: string[];
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
  user?: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
  };
  // Category-specific details
  carDetails?: any;
  houseDetails?: any;
  landDetails?: any;
  machineDetails?: any;
}

// Query keys
export const listingKeys = {
  all: ["listings"] as const,
  detail: (id: string) => [...listingKeys.all, "detail", id] as const,
};

// Hook to fetch a single listing by ID
export const useListing = (id: string) => {
  return useQuery({
    queryKey: listingKeys.detail(id),
    queryFn: async () => {
      try {
        const response = await apiClient.get<Listing>(`/listings/${id}`);
        return response.data;
      } catch (error: any) {
        console.error("Error fetching listing:", error);
        throw error;
      }
    },
    enabled: !!id,
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 1,
  });
};


import { useQuery } from "@tanstack/react-query";
import { authApiClient } from "@/lib/authApiClient";

export interface DashboardStats {
  users: {
    total: number;
    admins: number;
    regularUsers: number;
  };
  listings: {
    total: number;
    active: number;
    sold: number;
    pending: number;
    expired: number;
    featured: number;
  };
  byCategory: {
    CAR: {
      total: number;
      active: number;
      sold: number;
      pending: number;
      expired: number;
    };
    HOUSE: {
      total: number;
      active: number;
      sold: number;
      pending: number;
      expired: number;
    };
    LAND: {
      total: number;
      active: number;
      sold: number;
      pending: number;
      expired: number;
    };
    MACHINE: {
      total: number;
      active: number;
      sold: number;
      pending: number;
      expired: number;
    };
  };
  recentListings: Array<{
    id: string;
    title: string;
    category: string;
    price: number;
    currency: string;
    status: string;
    isFeatured: boolean;
    createdAt: string;
    user?: {
      firstName: string;
      lastName: string;
    };
  }>;
}

export const dashboardKeys = {
  all: ["dashboard"] as const,
  stats: () => [...dashboardKeys.all, "stats"] as const,
};

export const useDashboardStats = () => {
  return useQuery({
    queryKey: dashboardKeys.stats(),
    queryFn: async () => {
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.log("📊 Fetching Dashboard Statistics");
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

      const response = await authApiClient.get<DashboardStats>(
        "/listings/dashboard"
      );

      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.log("✅ Dashboard Statistics Retrieved");
      console.log("Total Users:", response.data.users.total);
      console.log("Total Listings:", response.data.listings.total);
      console.log("Active Listings:", response.data.listings.active);
      console.log("By Category:", {
        CAR: response.data.byCategory.CAR.total,
        HOUSE: response.data.byCategory.HOUSE.total,
        LAND: response.data.byCategory.LAND.total,
        MACHINE: response.data.byCategory.MACHINE.total,
      });
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

      return response.data;
    },
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    retry: 1,
  });
};

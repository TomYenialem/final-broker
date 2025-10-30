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
  // Car-specific filters (frontend keys with underscore prefix)
  car_fuelType?: string;
  car_transmission?: string;
  car_condition?: string;
  car_carType?: string; // Note: This may not map directly to backend
  // House-specific filters
  house_houseType?: string;
  house_bedrooms?: string;
  house_bathrooms?: string;
  house_furnished?: string;
  // Land-specific filters
  land_landType?: string;
  land_area?: string;
  land_zoning?: string;
  // Machine-specific filters
  machine_machineType?: string;
  machine_condition?: string;
  machine_power?: string; // Note: This may map to workingCapacity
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

        // Category-specific filters - map frontend keys to backend parameter names
        // Car filters
        if (filters.car_fuelType) {
          // Convert display name to enum value if needed
          const fuelType = convertFuelTypeToEnum(filters.car_fuelType);
          if (fuelType) params.append("carFuelType", fuelType);
        }
        if (filters.car_transmission) {
          const transmission = convertTransmissionToEnum(
            filters.car_transmission
          );
          if (transmission) params.append("carTransmission", transmission);
        }
        if (filters.car_condition) {
          const condition = convertVehicleConditionToEnum(
            filters.car_condition
          );
          if (condition) params.append("carCondition", condition);
        }
        // Note: car_carType is skipped as it doesn't map directly to a backend field

        // House filters
        if (filters.house_houseType) {
          const houseType = convertHouseTypeToEnum(filters.house_houseType);
          if (houseType) params.append("houseHouseType", houseType);
        }
        if (filters.house_bedrooms) {
          // Handle "5+" format by extracting the number
          const bedrooms = parseNumberWithPlus(filters.house_bedrooms);
          if (bedrooms !== null)
            params.append("houseBedrooms", bedrooms.toString());
        }
        if (filters.house_bathrooms) {
          // Handle "4+" format by extracting the number
          const bathrooms = parseNumberWithPlus(filters.house_bathrooms);
          if (bathrooms !== null)
            params.append("houseBathrooms", bathrooms.toString());
        }
        if (filters.house_furnished)
          params.append("houseFurnished", filters.house_furnished);

        // Land filters
        if (filters.land_landType) {
          const landPurpose = convertLandPurposeToEnum(filters.land_landType);
          if (landPurpose) params.append("landLandPurpose", landPurpose);
        }
        if (filters.land_zoning) {
          const zoningType = convertZoningTypeToEnum(filters.land_zoning);
          if (zoningType) params.append("landZoningType", zoningType);
        }
        // Handle land_area - parse range strings like "< 500 m²" to min/max
        if (filters.land_area) {
          const areaRange = parseLandAreaRange(filters.land_area);
          if (areaRange.minArea !== undefined) {
            params.append("landMinArea", areaRange.minArea.toString());
          }
          if (areaRange.maxArea !== undefined) {
            params.append("landMaxArea", areaRange.maxArea.toString());
          }
        }

        // Machine filters
        if (filters.machine_machineType)
          params.append("machineMachineType", filters.machine_machineType);
        if (filters.machine_condition) {
          const condition = convertMachineConditionToEnum(
            filters.machine_condition
          );
          if (condition) params.append("machineCondition", condition);
        }
        // Note: machine_power is skipped as it maps to workingCapacity which needs special handling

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
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

// Helper functions to convert frontend display names to backend enum values
function convertFuelTypeToEnum(value: string): string | null {
  const mapping: Record<string, string> = {
    Gasoline: "GASOLINE",
    Diesel: "DIESEL",
    Hybrid: "HYBRID",
    Electric: "ELECTRIC",
  };
  return mapping[value] || (value.toUpperCase() === value ? value : null);
}

function convertTransmissionToEnum(value: string): string | null {
  const mapping: Record<string, string> = {
    Manual: "MANUAL",
    Automatic: "AUTOMATIC",
  };
  return mapping[value] || (value.toUpperCase() === value ? value : null);
}

function convertVehicleConditionToEnum(value: string): string | null {
  const mapping: Record<string, string> = {
    New: "NEW",
    Excellent: "EXCELLENT",
    Good: "GOOD",
    "Needs Repair": "NEEDS_REPAIR",
    // Legacy mappings (if any old data exists)
    "Certified Pre-owned": "EXCELLENT",
    Used: "GOOD",
  };
  return mapping[value] || (value.toUpperCase() === value ? value : null);
}

function convertHouseTypeToEnum(value: string): string | null {
  const mapping: Record<string, string> = {
    Apartment: "APARTMENT",
    Villa: "VILLA",
    Townhouse: "TOWNHOUSE",
    Studio: "APARTMENT", // Map to closest match
    Duplex: "TOWNHOUSE", // Map to closest match
  };
  return mapping[value] || (value.toUpperCase() === value ? value : null);
}

function convertLandPurposeToEnum(value: string): string | null {
  const mapping: Record<string, string> = {
    Residential: "RESIDENTIAL",
    Commercial: "COMMERCIAL",
    Agricultural: "AGRICULTURAL",
    Industrial: "MIXED_USE", // Map to closest match
  };
  return mapping[value] || (value.toUpperCase() === value ? value : null);
}

function convertZoningTypeToEnum(value: string): string | null {
  const mapping: Record<string, string> = {
    Residential: "RESIDENTIAL",
    Commercial: "COMMERCIAL",
    "Mixed Use": "MIXED_USE",
    Agricultural: "MIXED_USE", // Map to closest match
    Industrial: "INDUSTRIAL",
  };
  return mapping[value] || (value.toUpperCase() === value ? value : null);
}

function convertMachineConditionToEnum(value: string): string | null {
  const mapping: Record<string, string> = {
    New: "NEW",
    Used: "USED",
    Refurbished: "RECONDITIONED",
  };
  return mapping[value] || (value.toUpperCase() === value ? value : null);
}

// Parse land area range strings like "< 500 m²", "500-1000 m²", "> 5000 m²"
function parseLandAreaRange(areaRange: string): {
  minArea?: number;
  maxArea?: number;
} {
  const result: { minArea?: number; maxArea?: number } = {};

  // Remove spaces and convert to lowercase for easier parsing
  const normalized = areaRange.replace(/\s/g, "").toLowerCase();

  if (normalized.startsWith("<")) {
    // Less than format: "< 500 m²"
    const match = normalized.match(/<(\d+)/);
    if (match) {
      result.maxArea = parseFloat(match[1]);
    }
  } else if (normalized.startsWith(">")) {
    // Greater than format: "> 5000 m²"
    const match = normalized.match(/>(\d+)/);
    if (match) {
      result.minArea = parseFloat(match[1]);
    }
  } else if (normalized.includes("-")) {
    // Range format: "500-1000 m²"
    const match = normalized.match(/(\d+)-(\d+)/);
    if (match) {
      result.minArea = parseFloat(match[1]);
      result.maxArea = parseFloat(match[2]);
    }
  }

  return result;
}

// Parse number values that may include "+" (e.g., "5+" -> 5)
function parseNumberWithPlus(value: string): number | null {
  // Remove any "+" and parse the number
  const numericValue = value.replace(/\+/g, "").trim();
  const parsed = parseInt(numericValue, 10);
  return isNaN(parsed) ? null : parsed;
}

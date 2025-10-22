export enum HouseType {
  DETACHED = "DETACHED",
  TOWNHOUSE = "TOWNHOUSE",
  VILLA = "VILLA",
  APARTMENT = "APARTMENT",
}

export enum ConstructionQuality {
  NEW_CONSTRUCTION = "NEW_CONSTRUCTION",
  RECENTLY_RENOVATED = "RECENTLY_RENOVATED",
  GOOD_CONDITION = "GOOD_CONDITION",
  NEEDS_RENOVATION = "NEEDS_RENOVATION",
}

export enum WaterSource {
  PUBLIC_NETWORK = "PUBLIC_NETWORK",
  PRIVATE_WELL = "PRIVATE_WELL",
  BOTH = "BOTH",
}

export interface HouseDetails {
  listingId: string;

  // Core house info
  houseType: HouseType;
  plotSize?: number;
  livingArea: number;
  bedrooms: number;
  bathrooms: number;
  constructionQuality: ConstructionQuality;

  // Utilities
  waterSource?: WaterSource;
  hasWaterTank?: boolean;
  hasGenerator?: boolean;
  hasInverter?: boolean;

  // Features (JSON arrays)
  securityFeatures: string[];
  interiorFeatures: string[];
  exteriorFeatures: string[];

  // Distances
  distanceToCityCenter?: number;
  distanceToSchools?: number;
  distanceToHospitals?: number;
  distanceToSupermarkets?: number;
  reasonForSelling: string;
  features: string[];
}

export interface HouseFormData {
  houseType: HouseType;
  plotSize: string; // string for form input
  livingArea: string; // string for form input
  bedrooms: string; // string for form input
  bathrooms: string; // string for form input
  constructionQuality: ConstructionQuality;

  // Utilities
  waterSource: WaterSource | "";
  hasWaterTank: boolean;
  hasGenerator: boolean;
  hasInverter: boolean;

  // Features
  securityFeatures: string[];
  interiorFeatures: string[];
  exteriorFeatures: string[];

  // Distances
  distanceToCityCenter: string; // string for form input
  distanceToSchools: string; // string for form input
  distanceToHospitals: string; // string for form input
  distanceToSupermarkets: string; // string for form input

  reasonForSelling: string;
  features: string[];
}

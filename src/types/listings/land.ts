export enum AreaUnit {
  SQUARE_METERS = "SQUARE_METERS",
  HECTARES = "HECTARES",
}

export enum Topography {
  FLAT = "FLAT",
  SLOPED = "SLOPED",
  HILLY = "HILLY",
}

export enum DocumentType {
  TITLE_DEED = "TITLE_DEED",
  SURFACE_RIGHT = "SURFACE_RIGHT",
  ASSIGNMENT_CONTRACT = "ASSIGNMENT_CONTRACT",
  LAND_USE_LICENSE = "LAND_USE_LICENSE",
}

export enum LandPurpose {
  AGRICULTURAL = "AGRICULTURAL",
  RESIDENTIAL = "RESIDENTIAL",
  COMMERCIAL = "COMMERCIAL",
  MIXED_USE = "MIXED_USE",
}

export enum SoilType {
  SANDY = "SANDY",
  CLAY = "CLAY",
  LOAMY = "LOAMY",
}

export enum ZoningType {
  RESIDENTIAL = "RESIDENTIAL",
  COMMERCIAL = "COMMERCIAL",
  INDUSTRIAL = "INDUSTRIAL",
  MIXED_USE = "MIXED_USE",
}

export enum UtilityAccess {
  CONNECTED = "CONNECTED",
  NEARBY = "NEARBY",
  NOT_AVAILABLE = "NOT_AVAILABLE",
  FEASIBLE = "FEASIBLE",
}

export interface LandDetails {
  listingId: string;

  // Core land info
  totalArea: number;
  areaUnit: AreaUnit;
  topography?: Topography;
  distanceFromMainRoad?: number;
  isDemarcated?: boolean;
  documentType?: DocumentType;
  landPurpose: LandPurpose;

  // Agricultural specific
  waterSource?: string;
  hasIrrigationSystem?: boolean;
  soilType?: SoilType;
  soilTested?: boolean;
  previousUse?: string;
  agriculturalSupport?: string;
  climateInfo?: string;

  // Residential/Commercial specific
  zoningType?: ZoningType;
  electricityAccess?: UtilityAccess;
  waterAccess?: UtilityAccess;
  sanitationAccess?: UtilityAccess;
  securityInfo?: string;
  // features: string[];
  additionalInformation?: string;
  customFeatures?: string[];
}

export interface LandFormData {
  totalArea: string;
  areaUnit: AreaUnit;
  topography: Topography | null;
  distanceFromMainRoad: string;
  isDemarcated: boolean;
  documentType: DocumentType | null;
  landPurpose: LandPurpose | null;

  // Agricultural
  waterSource: string;
  hasIrrigationSystem: boolean;
  soilType: SoilType | null;
  soilTested: boolean;
  previousUse: string;
  agriculturalSupport: string;
  climateInfo: string;

  // Residential/Commercial
  zoningType: ZoningType | null;
  electricityAccess: UtilityAccess | null;
  waterAccess: UtilityAccess | null;
  sanitationAccess: UtilityAccess | null;
  securityInfo: string;
  additionalInformation?: string;
  customFeatures?: string[];
  // features: string[]
}

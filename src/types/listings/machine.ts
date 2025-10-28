export enum MachineCondition {
  NEW = "NEW",
  USED = "USED",
  RECONDITIONED = "RECONDITIONED",
}

export enum SparePartsAvailability {
  EASILY_AVAILABLE = "EASILY_AVAILABLE",
  AVAILABLE = "AVAILABLE",
  DIFFICULT = "DIFFICULT",
  NOT_AVAILABLE = "NOT_AVAILABLE",
}

export interface MachineDetails {
  listingId: string;

  // Core machine info
  machineType: string;
  modelNumber?: string;
  condition: MachineCondition;
  manufactureYear?: number;
  hoursOfUse?: number;
  workingCapacity?: string;
  specifications?: string;
  serviceHistory: boolean;
  reasonForSale?: string;
  sparePartsAvailability?: SparePartsAvailability;
  currentLocation?: string;
  // Prisma-added fields
  additionalInformation?: string;
  customFeatures?: string[];
  // features?: string[];
}

export interface MachineFormData {
  machineType: string;
  modelNumber: string;
  condition: MachineCondition | null;
  manufactureYear: string; // string for form input
  hoursOfUse: string; // string for form input
  workingCapacity: string;
  specifications: string;
  serviceHistory: boolean;
  reasonForSale: string;
  sparePartsAvailability: SparePartsAvailability | null;
  currentLocation: string;
  // Prisma-added fields
  additionalInformation?: string;
  customFeatures?: string[];
  // features?: string[];
}

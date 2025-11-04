export enum FuelType {
  GASOLINE = "GASOLINE",
  DIESEL = "DIESEL",
  HYBRID = "HYBRID",
  ELECTRIC = "ELECTRIC",
}

export enum Transmission {
  MANUAL = "MANUAL",
  AUTOMATIC = "AUTOMATIC",
}

export enum VehicleCondition {
  NEW = "NEW",
  EXCELLENT = "EXCELLENT",
  GOOD = "GOOD",
  NEEDS_REPAIR = "NEEDS_REPAIR",
}

export enum InteriorType {
  LEATHER = "LEATHER",
  FABRIC = "FABRIC",
}

export enum VehicleOrigin {
  EUROPE = "EUROPE",
  ASIA = "ASIA",
  AMERICA = "AMERICA",
  AFRICA = "AFRICA",
}

export enum CustomsStatus {
  LEGALIZED = "LEGALIZED",
  PENDING = "PENDING",
  NOT_LEGALIZED = "NOT_LEGALIZED",
}

export interface CarDetails {
  listingId: string;
  make: string;
  model: string;
  trimLevel?: string;
  manufactureYear?: number;
  registrationYear?: number;
  mileage?: number;
  fuelType: FuelType;
  transmission: Transmission;
  condition: VehicleCondition;
  color?: string;
  interiorType?: InteriorType;
  vehicleOrigin?: VehicleOrigin;
  customsStatus: CustomsStatus;

  serviceHistory: boolean;
  additionalInformation?: string;
  features: string[];
}

export interface CarFormData {
  make: string;
  model: string;
  trimLevel: string;
  manufactureYear: string;
  registrationYear: string;
  mileage: string;
  fuelType: FuelType;
  transmission: Transmission;
  condition: VehicleCondition;
  color: string;
  interiorType: InteriorType;
  vehicleOrigin: VehicleOrigin;
  customsStatus: CustomsStatus;
  serviceHistory: boolean;
  additionalInformation: string;
  features: string[];
  customFeatures?: string[];
}

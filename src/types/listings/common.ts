export enum Currency {
  AOA = "AOA",
  USD = "USD",
  EUR = "EUR", 
}

export enum ListingStatus {
  ACTIVE = "ACTIVE",
  SOLD = "SOLD",
  PENDING = "PENDING",
  EXPIRED = "EXPIRED",
}

export enum ListingCategory {
  LAND = "LAND",
  CAR = "CAR",
  HOUSE = "HOUSE",
  MACHINE = "MACHINE",
}

export enum UserRole {
  ADMIN = "ADMIN",
  USER = "USER",
}

export interface CommonListingData {
  id?: string;
  title: string;
  description: string;
  price: number;
  currency: Currency;
  status: ListingStatus;
  category: ListingCategory;

  // Location
  province: string;
  municipality: string;
  neighborhood: string;

  // Media
  images: string[]; // JSON array as string[]
  videos?: string[];

  // Relationships
  // userId: string;

  // Timestamps
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CommonListingFormData {
  title: string;
  description: string;
  price: number; // string for form input
  currency: Currency;
  status: ListingStatus;
  province: string;
  municipality: string;
  neighborhood: string;
  videoFiles?: File[];
  videos?: string[];
  images: string[]; // preview URLs for display
  imageFiles: File[]; // actual File objects for upload

  category: ListingCategory;
}


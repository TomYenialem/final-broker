// stores/listingStore.ts
import { create } from "zustand";
import {
  CommonListingFormData,
  Currency,
  ListingStatus,
  ListingCategory,
} from "@/types/listings/common";
import {
  CarFormData,
  FuelType,
  Transmission,
  VehicleCondition,
  VehicleOrigin,
  InteriorType,
  CustomsStatus,
} from "@/types/listings/car";

interface ListingsState {
  commonFormData: CommonListingFormData;
  carFormData: CarFormData;

  setCommonFormData: (data: Partial<CommonListingFormData>) => void;
  setCarFormData: (data: Partial<CarFormData>) => void;
  reset: () => void;
}

export const useListingsStore = create<ListingsState>((set) => ({
  commonFormData: {
    title: "",
    description: "",
    price: 0,
    currency: Currency.AOA,
    status: ListingStatus.ACTIVE,
    province: "",
    municipality: "",
    neighborhood: "",
    videoUrl: "",
    images: [],
    category: ListingCategory.CAR, // default
  },
  carFormData: {
    make: "",
    model: "",
    trimLevel: "",
    manufactureYear: "",
    registrationYear: "",
    mileage: "",
    fuelType: "GASOLINE" as FuelType,
    transmission: "MANUAL" as Transmission,
    condition: "GOOD" as VehicleCondition,
    color: "",
    interiorType: "FABRIC" as InteriorType,
    vehicleOrigin: "EUROPE" as VehicleOrigin,
    customsStatus: "LEGALIZED" as CustomsStatus,
    serviceHistory: false,
    reasonForSelling: "",
    features: [],
  },
  setCommonFormData: (data) =>
    set((state) => ({
      commonFormData: { ...state.commonFormData, ...data },
    })),
  setCarFormData: (data) =>
    set((state) => ({ carFormData: { ...state.carFormData, ...data } })),
  reset: () =>
    set({
      commonFormData: {
        title: "",
        description: "",
        price: 0,
        currency: Currency.AOA,
        status: ListingStatus.ACTIVE,
        province: "",
        municipality: "",
        neighborhood: "",
        videoUrl: "",
        images: [],
        category: ListingCategory.CAR,
      },
      carFormData: {
        make: "",
        model: "",
        trimLevel: "",
        manufactureYear: "",
        registrationYear: "",
        mileage: "",
        fuelType: "GASOLINE" as FuelType,
        transmission: "MANUAL" as Transmission,
        condition: "GOOD" as VehicleCondition,
        color: "",
        interiorType: "FABRIC" as InteriorType,
        vehicleOrigin: "EUROPE" as VehicleOrigin,
        customsStatus: "LEGALIZED" as CustomsStatus,
        serviceHistory: false,
        reasonForSelling: "",
        features: [],
      },
    }),
}));

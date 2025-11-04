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
import {
  HouseFormData,
  HouseType,
  ConstructionQuality,
  WaterSource,
} from "@/types/listings/house";
import {
  LandFormData,
  AreaUnit,
  Topography,
  DocumentType,
  LandPurpose,
  SoilType,
  ZoningType,
  UtilityAccess,
} from "@/types/listings/land";
import {
  MachineFormData,
  MachineCondition,
  SparePartsAvailability,
} from "@/types/listings/machine";

interface ListingsState {
  commonFormData: CommonListingFormData;
  carFormData: CarFormData;
  houseFormData: HouseFormData;
  landFormData: LandFormData;
  machineFormData: MachineFormData;

  setCommonFormData: (data: Partial<CommonListingFormData>) => void;
  setCarFormData: (data: Partial<CarFormData>) => void;
  setHouseFormData: (data: Partial<HouseFormData>) => void;
  setLandFormData: (data: Partial<LandFormData>) => void;
  setMachineFormData: (data: Partial<MachineFormData>) => void;
  reset: () => void;
}

export const useListingsStore = create<ListingsState>((set) => ({
  // ---------------- COMMON ----------------
  commonFormData: {
    title: "",
    description: "",
    price: 0,
    currency: Currency.AOA,
    status: ListingStatus.ACTIVE,
    province: "",
    municipality: "",
    neighborhood: "",
    videos: [],
    videoFiles: [],
    images: [],
    imageFiles: [],
    category: ListingCategory.CAR,
  },

  // ---------------- CAR ----------------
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
    additionalInformation: "",
    features: [],
    customFeatures: [],
  },

  // ---------------- HOUSE ----------------
  houseFormData: {
    houseType: HouseType.APARTMENT,
    plotSize: "",
    livingArea: "",
    bedrooms: "",
    bathrooms: "",
    constructionQuality: ConstructionQuality.GOOD_CONDITION,
    waterSource: "",
    hasWaterTank: false,
    hasGenerator: false,
    hasInverter: false,
    securityFeatures: [],
    interiorFeatures: [],
    exteriorFeatures: [],
    distanceToCityCenter: "",
    distanceToSchools: "",
    distanceToHospitals: "",
    distanceToSupermarkets: "",
    reasonForSelling: "",
    features: [],
  },

  // ---------------- LAND ----------------
  landFormData: {
    totalArea: "",
    areaUnit: AreaUnit.SQUARE_METERS,
    topography: null as Topography | null,
    distanceFromMainRoad: "",
    isDemarcated: false,
    documentType: null as DocumentType | null,
    landPurpose: null as LandPurpose | null,
    waterSource: "",
    hasIrrigationSystem: false,
    soilType: null as SoilType | null,
    soilTested: false,
    previousUse: "",
    agriculturalSupport: "",
    climateInfo: "",
    zoningType: null as ZoningType | null,
    electricityAccess: null as UtilityAccess | null,
    waterAccess: null as UtilityAccess | null,
    sanitationAccess: null as UtilityAccess | null,
    securityInfo: "",
    additionalInformation: "",
    customFeatures: [],
  },

  // ---------------- MACHINE ----------------
  machineFormData: {
    machineType: "",
    modelNumber: "",
    condition: MachineCondition.USED,
    manufactureYear: "",
    hoursOfUse: "",
    workingCapacity: "",
    specifications: "",
    serviceHistory: false,
    reasonForSale: "",
    sparePartsAvailability: null as SparePartsAvailability | null,
    currentLocation: "",
    additionalInformation: "",
    customFeatures: [],
    // features: [],
  },

  // ---------------- SETTERS ----------------
  setCommonFormData: (data) =>
    set((state) => ({ commonFormData: { ...state.commonFormData, ...data } })),
  setCarFormData: (data) =>
    set((state) => ({ carFormData: { ...state.carFormData, ...data } })),
  setHouseFormData: (data) =>
    set((state) => ({ houseFormData: { ...state.houseFormData, ...data } })),
  setLandFormData: (data) =>
    set((state) => ({ landFormData: { ...state.landFormData, ...data } })),
  setMachineFormData: (data) =>
    set((state) => ({
      machineFormData: { ...state.machineFormData, ...data },
    })),

  // ---------------- RESET ----------------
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
        videos: [],
        images: [],
        imageFiles: [],
        videoFiles: [],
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
        additionalInformation: "",
        features: [],
        customFeatures: [],
      },
      houseFormData: {
        houseType: HouseType.APARTMENT,
        plotSize: "",
        livingArea: "",
        bedrooms: "",
        bathrooms: "",
        constructionQuality: ConstructionQuality.GOOD_CONDITION,
        waterSource: "",
        hasWaterTank: false,
        hasGenerator: false,
        hasInverter: false,
        securityFeatures: [],
        interiorFeatures: [],
        exteriorFeatures: [],
        distanceToCityCenter: "",
        distanceToSchools: "",
        distanceToHospitals: "",
        distanceToSupermarkets: "",
        reasonForSelling: "",
        features: [],
      },
      landFormData: {
        totalArea: "",
        areaUnit: AreaUnit.SQUARE_METERS,
        topography: null,
        distanceFromMainRoad: "",
        isDemarcated: false,
        documentType: null,
        landPurpose: null,
        waterSource: "",
        hasIrrigationSystem: false,
        soilType: null,
        soilTested: false,
        previousUse: "",
        agriculturalSupport: "",
        climateInfo: "",
        zoningType: null,
        electricityAccess: null,
        waterAccess: null,
        sanitationAccess: null,
        securityInfo: "",
        additionalInformation: "",
        customFeatures: [],
      },
      machineFormData: {
        machineType: "",
        modelNumber: "",
        condition: MachineCondition.USED,
        manufactureYear: "",
        hoursOfUse: "",
        workingCapacity: "",
        specifications: "",
        serviceHistory: false,
        reasonForSale: "",
        sparePartsAvailability: null,
        currentLocation: "",
        additionalInformation: "",
        customFeatures: [],
        // features: [],
      },
    }),
}));

"use client";

import CarListingForm from "@/components/CatagoryForms/CarListingFom";
import { useListingsStore } from "@/store/listingsStore";

export default function Car() {
  const commonFormData  = useListingsStore((state)=>state.commonFormData);

  return <CarListingForm commonFormData={commonFormData} />;
}

// hooks/useCar.ts
import { useMutation } from "@tanstack/react-query";
import api from "@/lib/apiClient";
import { CommonListingData } from "@/types/listings/common";
import { CarFormData } from "@/types/listings/car";

interface CarPayload {
  commonFormData: CommonListingData;
  carFormData: CarFormData;
}

export const useAddCar = () => {
  return useMutation({
    // ✅ use `mutationFn` key
    mutationFn: async (data: CarPayload) => {
      const formData = new FormData();

      // Append common data
      Object.entries(data.commonFormData).forEach(([key, value]) => {
        if (key === "images") {
          (value as File[]).forEach((file) => formData.append("images", file));
        } else if (value !== undefined && value !== null) {
          formData.append(key, String(value));
        }
      });

      // Append car data
      Object.entries(data.carFormData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, String(value));
        }
      });

      const res = await api.post("/car-listings", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      return res.data;
    },

    // ✅ optional callbacks
    onSuccess: () => {
      console.log("Car added successfully!");
    },
    onError: (error) => {
      console.error("Error adding car:", error);
    },
  });
};

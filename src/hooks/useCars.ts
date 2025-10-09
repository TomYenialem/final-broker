import { useMutation } from "@tanstack/react-query";
import api from "@/lib/apiClient";
import { CommonListingData } from "@/types/listings/common";
import { CarFormData } from "@/types/listings/car";

interface CarPayload {
  commonFormData: CommonListingData;
  carFormData: CarFormData;
}


export const useAddCar = () => {
  const mutation = useMutation({
    mutationFn: async (data: CarPayload): Promise<CarPayload> => {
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

    onSuccess: (data) => {
      console.log("Car added successfully!", data);
      // You might want to invalidate queries here
      // queryClient.invalidateQueries({ queryKey: ['cars'] });
    },

    onError: (error: any) => {
      console.error("Error adding car:", error);
      // Consider integrating with a toast notification system
    },
  });

  return {
    ...mutation,
    isLoading: mutation.isPending,
  };
};

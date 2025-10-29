import { useMutation } from "@tanstack/react-query";
import authApiClient from "@/lib/authApiClient";
import { CommonListingFormData } from "@/types/listings/common";
import { CarFormData } from "@/types/listings/car";
import toast from "react-hot-toast";

interface CarPayload {
  commonFormData: CommonListingFormData;
  carFormData: CarFormData;
}

export const useAddCar = () => {
  const mutation = useMutation({
    mutationFn: async (data: CarPayload): Promise<any> => {
      const formData = new FormData();

      // Append root-level fields from common data
      formData.append("title", data.commonFormData.title);
      formData.append("description", data.commonFormData.description);
      formData.append("price", String(data.commonFormData.price));
      formData.append("currency", data.commonFormData.currency);

      if (data.commonFormData.province) {
        formData.append("province", data.commonFormData.province);
      }
      if (data.commonFormData.municipality) {
        formData.append("municipality", data.commonFormData.municipality);
      }
      if (data.commonFormData.neighborhood) {
        formData.append("neighborhood", data.commonFormData.neighborhood);
      }
      if (
        data.commonFormData.videoFiles &&
        data.commonFormData.videoFiles.length > 0
      ) {
        data.commonFormData.videoFiles.forEach((files) => {
          formData.append("files", files);
        });
      }

      // Append files with key 'files' (backend expects this key)
      if (
        data.commonFormData.imageFiles &&
        data.commonFormData.imageFiles.length > 0
      ) {
        data.commonFormData.imageFiles.forEach((file) => {
          formData.append("files", file);
        });
      }

      // Separate standard features from custom features
      // Standard features are those that are in the STANDARD_FEATURES list (handled by checkboxes)
      // Custom features are those added via the "Additional Custom Features" input
      const standardFeatures = data.carFormData.features || [];
      const customFeatures = data.carFormData.customFeatures || [];

      // Prepare carDetails object
      const carDetails = {
        make: data.carFormData.make,
        model: data.carFormData.model,
        fuelType: data.carFormData.fuelType,
        transmission: data.carFormData.transmission,
        condition: data.carFormData.condition,
        customsStatus: data.carFormData.customsStatus,
        features: standardFeatures,
        ...(data.carFormData.trimLevel && {
          trimLevel: data.carFormData.trimLevel,
        }),
        ...(data.carFormData.manufactureYear && {
          manufactureYear: parseInt(data.carFormData.manufactureYear),
        }),
        ...(data.carFormData.registrationYear && {
          registrationYear: parseInt(data.carFormData.registrationYear),
        }),
        ...(data.carFormData.mileage && {
          mileage: parseInt(data.carFormData.mileage),
        }),
        ...(data.carFormData.color && { color: data.carFormData.color }),
        ...(data.carFormData.interiorType && {
          interiorType: data.carFormData.interiorType,
        }),
        ...(data.carFormData.vehicleOrigin && {
          vehicleOrigin: data.carFormData.vehicleOrigin,
        }),
        ...(data.carFormData.serviceHistory !== undefined && {
          serviceHistory: data.carFormData.serviceHistory,
        }),
        ...(data.carFormData.reasonForSelling && {
          additionalInformation: data.carFormData.reasonForSelling,
        }),
        ...(customFeatures.length > 0 && { customFeatures: customFeatures }),
      };

      // Append carDetails as JSON string (backend parses this)
      formData.append("carDetails", JSON.stringify(carDetails));

      const res = await authApiClient.post("/car-listings", formData, {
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

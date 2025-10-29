import { useMutation } from "@tanstack/react-query";
import authApiClient from "@/lib/authApiClient";
import toast from "react-hot-toast";
import { CommonListingFormData } from "@/types/listings/common";
import {
  MachineFormData,
  MachineCondition,
  SparePartsAvailability,
} from "@/types/listings/machine";

interface MachinePayload {
  commonFormData: CommonListingFormData;
  machineFormData: MachineFormData;
  files?: File[];
}

export const useAddMachine = () => {
  const mutation = useMutation({
    mutationFn: async ({
      commonFormData,
      machineFormData,
      files,
    }: MachinePayload) => {
      const formData = new FormData();

      // Append common fields
      formData.append("title", commonFormData.title || "");
      formData.append("description", commonFormData.description || "");
      formData.append("price", String(commonFormData.price ?? 0));
      formData.append("currency", commonFormData.currency || "ETB");
      formData.append("province", commonFormData.province || "");
      formData.append("municipality", commonFormData.municipality || "");
      formData.append("neighborhood", commonFormData.neighborhood || "");

      // Append images
      if (commonFormData.imageFiles?.length) {
        commonFormData.imageFiles.forEach((file) =>
          formData.append("files", file)
        );
      }

      // Append videos
      if (commonFormData.videoFiles?.length) {
        commonFormData.videoFiles.forEach((file) =>
          formData.append("files", file)
        );
      }

      // Build machineDetails
      const machineDetails = {
        machineType: machineFormData.machineType || "",
        condition: machineFormData.condition || MachineCondition.USED,
        serviceHistory: Boolean(machineFormData.serviceHistory),
        ...(machineFormData.modelNumber
          ? { modelNumber: machineFormData.modelNumber }
          : {}),
        ...(machineFormData.manufactureYear != null
          ? { manufactureYear: Number(machineFormData.manufactureYear) }
          : {}),
        ...(machineFormData.hoursOfUse != null
          ? { hoursOfUse: Number(machineFormData.hoursOfUse) }
          : {}),
        ...(machineFormData.workingCapacity
          ? { workingCapacity: machineFormData.workingCapacity }
          : {}),
        ...(machineFormData.specifications
          ? { specifications: machineFormData.specifications }
          : {}),
        // Additional information (from "Reason for Sale" field)
        ...(machineFormData.reasonForSale && {
          additionalInformation: machineFormData.reasonForSale,
        }),
        // If reasonForSale is not set but additionalInformation is, use that
        ...(!machineFormData.reasonForSale &&
          machineFormData.additionalInformation && {
            additionalInformation: machineFormData.additionalInformation,
          }),
        ...(machineFormData.sparePartsAvailability
          ? { sparePartsAvailability: machineFormData.sparePartsAvailability }
          : {}),
        ...(machineFormData.currentLocation
          ? { currentLocation: machineFormData.currentLocation }
          : {}),
        // Custom features (from "Additional Custom Features" input)
        ...(machineFormData.customFeatures &&
          machineFormData.customFeatures.length > 0 && {
            customFeatures: machineFormData.customFeatures,
          }),
      };

      formData.append("machineDetails", JSON.stringify(machineDetails));

      const response = await authApiClient.post("/machine-listings", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      return response.data;
    },

    onSuccess: (data) => {
      console.log("Machine added successfully:", data);
    },

    onError: (error: any) => {
      console.error("Error adding machine:", error);
    },
  });

  return {
    ...mutation,
    isLoading: mutation.isPending,
  };
};

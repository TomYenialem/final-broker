"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Head from "next/head";
import Link from "next/link";
import { useListingsStore } from "@/store/listingsStore";
import {
  MachineFormData,
  MachineCondition,
  SparePartsAvailability,
} from "@/types/listings/machine";
import { useAddMachine } from "@/hooks/useMachines";
import toast from "react-hot-toast";
import { MoonLoader } from "react-spinners";

// Standard features categorized by machine type
const STANDARD_MACHINE_FEATURES = {
  GENERAL: [
    "Well Maintained",
    "Low Hours",
    "Service History Available",
    "Ready to Work",
    "No Major Repairs Needed",
    "Original Manufacturer Parts",
    "Operator Manual Included",
    "Safety Features Intact",
    "Recent Service",
    "Warranty Available",
    "Training Provided",
    "Delivery Available",
  ],
  CONSTRUCTION: [
    "GPS System",
    "Air Conditioning",
    "Heated Cabin",
    "Backup Camera",
    "Quick Coupler",
    "Laser Guided",
    "Track Type",
    "Wheel Type",
    "Articulated Steering",
    "High Flow Hydraulics",
    "Ripper Attachment",
    "Hammer Ready",
  ],
  AGRICULTURAL: [
    "4WD Capability",
    "PTO Shaft",
    "Three-Point Hitch",
    "Hydraulic Outlets",
    "Cab Suspension",
    "Front Weights",
    "Differential Lock",
    "Creep Speed",
    "Air Seeder Ready",
    "GPS Ready",
    "Climate Control",
    "Front PTO",
  ],
  INDUSTRIAL: [
    "Programmable Logic",
    "Automated Operation",
    "Digital Display",
    "Remote Monitoring",
    "Energy Efficient",
    "Safety Guards",
    "Emergency Stop",
    "Overload Protection",
    "Vibration Dampening",
    "Noise Reduction",
    "Dust Extraction",
    "Coolant System",
  ],
  TRANSPORT: [
    "Power Steering",
    "Air Brakes",
    "ABS System",
    "Cruise Control",
    "Sleeping Cabin",
    "Refrigerator",
    "Multiple Gears",
    "Heavy Duty Suspension",
    "Fog Lights",
    "Reverse Alarm",
    "Tachograph",
    "Navigation System",
  ],
};

export default function MachineListingForm() {
  const router = useRouter();
  const [currentFeature, setCurrentFeature] = useState("");

  const machineFormData = useListingsStore((state) => state.machineFormData);
  const setMachineFormData = useListingsStore(
    (state) => state.setMachineFormData
  );
  const commonFormData = useListingsStore((state) => state.commonFormData);
  const resetForm = useListingsStore((state) => state.reset);
  const { mutate: addMachine, isLoading } = useAddMachine();

  const handleInputChange = (field: keyof MachineFormData, value: any) => {
    setMachineFormData({ [field]: value });
  };

  const handleStandardFeatureToggle = (feature: string) => {
    const currentFeatures = machineFormData.customFeatures || [];
    if (currentFeatures.includes(feature)) {
      setMachineFormData({
        customFeatures: currentFeatures.filter((f) => f !== feature),
      });
    } else {
      setMachineFormData({
        customFeatures: [...currentFeatures, feature],
      });
    }
  };

  const handleAddFeature = () => {
    if (
      currentFeature.trim() &&
      !machineFormData.customFeatures?.includes(currentFeature.trim())
    ) {
      setMachineFormData({
        customFeatures: [
          ...(machineFormData.customFeatures || []),
          currentFeature.trim(),
        ],
      });
      setCurrentFeature("");
    }
  };

  const handleRemoveFeature = (index: number) => {
    const updatedFeatures =
      machineFormData.customFeatures?.filter((_, i) => i !== index) || [];
    setMachineFormData({ customFeatures: updatedFeatures });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    addMachine(
      { commonFormData, machineFormData },
      {
        onSuccess: (response: any) => {
          resetForm(); // Reset all form data after successful submission
          router.push("/dashboard/listings/machine");
          toast.success(
            response?.message || "Machine listing added successfully!"
          );
        },
        onError: (error: any) => {
          toast.error(
            error?.response?.data?.message || "Failed to add machine listing."
          );
        },
      }
    );
  };

  // Get all standard features for display
  const allStandardFeatures = Object.values(STANDARD_MACHINE_FEATURES).flat();

  return (
    <>
      <Head>
        <title>Add Machine Details</title>
        <meta
          name="description"
          content="Add specific details for your machine listing"
        />
      </Head>

      <div className="body-wrapper ">
        {/* BREADCRUMB AREA START */}
        <div
          className="mb-70 text-left bg-overlay-white-30 bg-image py-2 px-3"
          data-bs-bg="img/bg/14.jpg"
        >
          <div className="container p-0 m-0">
            <div className="row">
              <div className="col-lg-12">
                <div className="ltn__breadcrumb-inner">
                  <h1 className="page-title">Add Machine Details</h1>
                  <div className="ltn__breadcrumb-list">
                    <ul>
                      <li>
                        <Link href="/">
                          <span className="ltn__secondary-color">
                            <i className="flaticon-home-2"></i>
                          </span>{" "}
                          Home
                        </Link>
                      </li>
                      <li>
                        <Link href="/AddListing">Add Listing</Link>
                      </li>
                      <li>Machine Details</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* BREADCRUMB AREA END */}

        {/* APPOINTMENT AREA START */}
        <div className="ltn__appointment-area pt-115--- pb-120">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="ltn__appointment-inner">
                  <form onSubmit={handleSubmit}>
                    {/* Basic Machine Info */}
                    <div className="ltn__apartments-tab-content-inner">
                      <h6>Basic Machine Information</h6>
                      <div className="row">
                        <div className="col-md-6">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Machine Type *"
                              value={machineFormData.machineType}
                              onChange={(e) =>
                                handleInputChange("machineType", e.target.value)
                              }
                              required
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Model Number"
                              value={machineFormData.modelNumber || ""}
                              onChange={(e) =>
                                handleInputChange("modelNumber", e.target.value)
                              }
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Condition & Specifications */}
                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Condition & Specifications</h6>
                      <div className="row">
                        <div className="col-md-4">
                          <div className="input-item">
                            <select
                              value={machineFormData.condition || ""}
                              onChange={(e) =>
                                handleInputChange("condition", e.target.value)
                              }
                              className="nice-select"
                              required
                            >
                              <option value="">Condition *</option>
                              <option value={MachineCondition.NEW}>New</option>
                              <option value={MachineCondition.USED}>
                                Used
                              </option>
                              <option value={MachineCondition.RECONDITIONED}>
                                Reconditioned
                              </option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Manufacture Year"
                              value={machineFormData.manufactureYear || ""}
                              onChange={(e) =>
                                handleInputChange(
                                  "manufactureYear",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Hours of Use"
                              value={machineFormData.hoursOfUse || ""}
                              onChange={(e) =>
                                handleInputChange("hoursOfUse", e.target.value)
                              }
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Working Capacity & Specifications */}
                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Working Capacity & Specifications</h6>
                      <div className="row">
                        <div className="col-md-12">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Working Capacity (e.g., 5 tons, 200 HP)"
                              value={machineFormData.workingCapacity || ""}
                              onChange={(e) =>
                                handleInputChange(
                                  "workingCapacity",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                        </div>
                      </div>
                      <div className="row mt-3">
                        <div className="col-md-12">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <textarea
                              placeholder="Technical Specifications"
                              rows={4}
                              value={machineFormData.specifications || ""}
                              onChange={(e) =>
                                handleInputChange(
                                  "specifications",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Service & Maintenance */}
                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Service & Maintenance</h6>
                      <div className="row">
                        <div className="col-md-6">
                          <div className="input-item">
                            <select
                              value={
                                machineFormData.sparePartsAvailability || ""
                              }
                              onChange={(e) =>
                                handleInputChange(
                                  "sparePartsAvailability",
                                  e.target.value
                                )
                              }
                              className="nice-select"
                            >
                              <option value="">Spare Parts Availability</option>
                              <option
                                value={SparePartsAvailability.EASILY_AVAILABLE}
                              >
                                Easily Available
                              </option>
                              <option value={SparePartsAvailability.AVAILABLE}>
                                Available
                              </option>
                              <option value={SparePartsAvailability.DIFFICULT}>
                                Difficult
                              </option>
                              <option
                                value={SparePartsAvailability.NOT_AVAILABLE}
                              >
                                Not Available
                              </option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Current Location"
                              value={machineFormData.currentLocation || ""}
                              onChange={(e) =>
                                handleInputChange(
                                  "currentLocation",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                        </div>
                      </div>
                      <div className="row mt-3">
                        <div className="col-md-12">
                          <label className="checkbox-item">
                            Has Service History
                            <input
                              type="checkbox"
                              checked={machineFormData.serviceHistory}
                              onChange={(e) =>
                                handleInputChange(
                                  "serviceHistory",
                                  e.target.checked
                                )
                              }
                            />
                            <span className="checkmark"></span>
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Additional Information */}
                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Additional Information</h6>
                      <div className="input-item input-item-textarea ltn__custom-icon">
                        <textarea
                          placeholder="Additional Information"
                          rows={4}
                          value={machineFormData.reasonForSale || ""}
                          onChange={(e) =>
                            handleInputChange("reasonForSale", e.target.value)
                          }
                        />
                      </div>
                    </div>
                    {/* Standard Machine Features */}
                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Standard Machine Features</h6>

                      {/* General Features */}
                      <div className="mb-4">
                        <h6 className="text-primary mb-3">General Features</h6>
                        <div className="row">
                          {STANDARD_MACHINE_FEATURES.GENERAL.map((feature) => (
                            <div key={feature} className="col-lg-4 col-md-6">
                              <label className="checkbox-item">
                                {feature}
                                <input
                                  type="checkbox"
                                  checked={
                                    machineFormData.customFeatures?.includes(
                                      feature
                                    ) || false
                                  }
                                  onChange={() =>
                                    handleStandardFeatureToggle(feature)
                                  }
                                />
                                <span className="checkmark"></span>
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Construction Equipment Features */}
                      <div className="mb-4">
                        <h6 className="text-primary mb-3">
                          Construction Equipment Features
                        </h6>
                        <div className="row">
                          {STANDARD_MACHINE_FEATURES.CONSTRUCTION.map(
                            (feature) => (
                              <div key={feature} className="col-lg-4 col-md-6">
                                <label className="checkbox-item">
                                  {feature}
                                  <input
                                    type="checkbox"
                                    checked={
                                      machineFormData.customFeatures?.includes(
                                        feature
                                      ) || false
                                    }
                                    onChange={() =>
                                      handleStandardFeatureToggle(feature)
                                    }
                                  />
                                  <span className="checkmark"></span>
                                </label>
                              </div>
                            )
                          )}
                        </div>
                      </div>

                      {/* Agricultural Equipment Features */}
                      <div className="mb-4">
                        <h6 className="text-primary mb-3">
                          Agricultural Equipment Features
                        </h6>
                        <div className="row">
                          {STANDARD_MACHINE_FEATURES.AGRICULTURAL.map(
                            (feature) => (
                              <div key={feature} className="col-lg-4 col-md-6">
                                <label className="checkbox-item">
                                  {feature}
                                  <input
                                    type="checkbox"
                                    checked={
                                      machineFormData.customFeatures?.includes(
                                        feature
                                      ) || false
                                    }
                                    onChange={() =>
                                      handleStandardFeatureToggle(feature)
                                    }
                                  />
                                  <span className="checkmark"></span>
                                </label>
                              </div>
                            )
                          )}
                        </div>
                      </div>

                      {/* Industrial Machine Features */}
                      <div className="mb-4">
                        <h6 className="text-primary mb-3">
                          Industrial Machine Features
                        </h6>
                        <div className="row">
                          {STANDARD_MACHINE_FEATURES.INDUSTRIAL.map(
                            (feature) => (
                              <div key={feature} className="col-lg-4 col-md-6">
                                <label className="checkbox-item">
                                  {feature}
                                  <input
                                    type="checkbox"
                                    checked={
                                      machineFormData.customFeatures?.includes(
                                        feature
                                      ) || false
                                    }
                                    onChange={() =>
                                      handleStandardFeatureToggle(feature)
                                    }
                                  />
                                  <span className="checkmark"></span>
                                </label>
                              </div>
                            )
                          )}
                        </div>
                      </div>

                      {/* Transport Vehicle Features */}
                      <div className="mb-4">
                        <h6 className="text-danger mb-3">
                          Transport Vehicle Features
                        </h6>
                        <div className="row">
                          {STANDARD_MACHINE_FEATURES.TRANSPORT.map(
                            (feature) => (
                              <div key={feature} className="col-lg-4 col-md-6">
                                <label className="checkbox-item">
                                  {feature}
                                  <input
                                    type="checkbox"
                                    checked={
                                      machineFormData.customFeatures?.includes(
                                        feature
                                      ) || false
                                    }
                                    onChange={() =>
                                      handleStandardFeatureToggle(feature)
                                    }
                                  />
                                  <span className="checkmark"></span>
                                </label>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Custom Features */}
                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Additional Custom Features</h6>
                      <div className="row">
                        <div className="col-md-8">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Add custom feature (e.g., Custom Paint Job, Special Attachments, etc.)"
                              value={currentFeature}
                              onChange={(e) =>
                                setCurrentFeature(e.target.value)
                              }
                              onKeyPress={(e) => {
                                if (e.key === "Enter") {
                                  e.preventDefault();
                                  handleAddFeature();
                                }
                              }}
                            />
                          </div>
                        </div>
                        <div className="col-md-4">
                          <a
                            href="#"
                            className="btn theme-btn-1 btn-effect-1 text-uppercase w-100"
                            onClick={(e) => {
                              e.preventDefault();
                              handleAddFeature();
                            }}
                          >
                            Add Custom Feature
                          </a>
                        </div>
                      </div>

                      <div className="mt-3 d-flex flex-wrap gap-2">
                        {machineFormData.customFeatures
                          ?.filter((f: any) => !allStandardFeatures.includes(f))
                          .map((feature, index) => (
                            <span
                              key={index}
                              className="badge bg-primary d-flex align-items-center"
                              style={{
                                background: "#4a6cf7",
                                padding: "8px 12px",
                                borderRadius: "4px",
                                fontSize: "14px",
                              }}
                            >
                              {feature}
                              <button
                                type="button"
                                className="ms-2"
                                style={{
                                  background: "none",
                                  border: "none",
                                  color: "white",
                                  cursor: "pointer",
                                  fontSize: "16px",
                                  lineHeight: "1",
                                }}
                                onClick={() => {
                                  // Get all custom features (non-standard)
                                  const customFeatures =
                                    machineFormData.customFeatures?.filter(
                                      (f) => !allStandardFeatures.includes(f)
                                    ) || [];

                                  // Find the actual feature to remove from the custom features array
                                  const featureToRemove = customFeatures[index];

                                  // Remove from customFeatures array
                                  const updatedFeatures =
                                    machineFormData.customFeatures?.filter(
                                      (f) => f !== featureToRemove
                                    ) || [];

                                  setMachineFormData({
                                    customFeatures: updatedFeatures,
                                  });
                                }}
                                aria-label="Remove"
                              >
                                ×
                              </button>
                            </span>
                          ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="btn-wrapper text-center--- mt-3">
                      <a
                        href="#"
                        className="btn theme-btn-1 btn-effect-1 text-uppercase mb-3"
                        onClick={(e) => {
                          e.preventDefault();
                          router.back();
                        }}
                      >
                        Back
                      </a>
                      <button
                        type="submit"
                        className="btn theme-btn-1 btn-effect-1 text-uppercase "
                        disabled={isLoading}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "8px", // space between spinner and text
                        }}
                      >
                        {isLoading ? (
                          <>
                            <MoonLoader size={20} color="#fff" />{" "}
                            {/* optional: set color */}
                            <span>Submitting...</span>
                          </>
                        ) : (
                          "Submit Machine Listing"
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* APPOINTMENT AREA END */}
      </div>

      <style jsx>{`
        .spinner {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .mt-40 {
          margin-top: 40px;
        }
      `}</style>
    </>
  );
}

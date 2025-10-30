"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Head from "next/head";
import Link from "next/link";
import { useListingsStore } from "@/store/listingsStore";
import { CarFormData } from "@/types/listings/car";
import { useAddCar } from "@/hooks/useCars";
import toast from "react-hot-toast";
import { FaSpinner } from "react-icons/fa";
import { MoonLoader } from "react-spinners";

const STANDARD_FEATURES = [
  "Air Conditioning",
  "Power Steering",
  "Power Windows",
  "Central Locking",
  "ABS Brakes",
  "Airbags",
  "GPS Navigation",
  "Bluetooth",
  "USB Port",
  "Sunroof",
  "Alloy Wheels",
  "Fog Lights",
  "Rear Camera",
  "Parking Sensors",
  "Cruise Control",
  "Leather Seats",
  "Heated Seats",
  "Keyless Entry",
  "Start Button",
  "Digital Dashboard",
];

export default function CarListingForm() {
  const router = useRouter();

  const carFormData = useListingsStore((state) => state.carFormData);
  const setCarFormData = useListingsStore((state) => state.setCarFormData);
  const commonFormData = useListingsStore((state) => state.commonFormData);
  const resetForm = useListingsStore((state) => state.reset);
  const { mutate: addCar, isLoading } = useAddCar();

  const [currentFeature, setCurrentFeature] = useState("");

  const handleInputChange = (field: keyof CarFormData, value: any) => {
    setCarFormData({ [field]: value });
  };

  const handleAddFeature = () => {
    const trimmedFeature = currentFeature.trim();
    const customFeatures = carFormData.customFeatures || [];
    if (trimmedFeature && !customFeatures.includes(trimmedFeature)) {
      setCarFormData({ customFeatures: [...customFeatures, trimmedFeature] });
      setCurrentFeature("");
    }
  };

  const handleRemoveFeature = (index: number) => {
    const customFeatures = carFormData.customFeatures || [];
    setCarFormData({
      customFeatures: customFeatures.filter((_, i) => i !== index),
    });
  };

  const handleStandardFeatureToggle = (feature: string) => {
    if (carFormData.features.includes(feature)) {
      setCarFormData({
        features: carFormData.features.filter((f) => f !== feature),
      });
    } else {
      setCarFormData({ features: [...carFormData.features, feature] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    addCar(
      { commonFormData, carFormData },
      {
        onSuccess: (response: any) => {
          resetForm(); // Reset all form data after successful submission
          router.push("/dashboard/listings/car");
          toast.success(response?.message || "Car listing added successfully!");
        },
        onError: (error: any) => {
          toast.error(
            error?.response?.data?.message || "Failed to add car listing."
          );
        },
      }
    );
  };

  return (
    <>
      <Head>
        <title>Add Car Details - Quarter</title>
        <meta
          name="description"
          content="Add specific details for your car listing"
        />
      </Head>

      <div className="body-wrapper">
        {/* BREADCRUMB AREA START */}
        <div
          className="mb-70 text-left bg-overlay-white-30 bg-image py-2 px-3"
          data-bs-bg="img/bg/14.jpg"
        >
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="ltn__breadcrumb-inner">
                  <h1 className="page-title">Add Car Details</h1>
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
                      <li>Car Details</li>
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
                    {/* Basic Vehicle Info */}
                    <div className="ltn__apartments-tab-content-inner">
                      <h6>Basic Vehicle Information</h6>
                      <div className="row">
                        <div className="col-md-6">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Make *"
                              value={carFormData.make}
                              onChange={(e) =>
                                handleInputChange("make", e.target.value)
                              }
                              required
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Model *"
                              value={carFormData.model}
                              onChange={(e) =>
                                handleInputChange("model", e.target.value)
                              }
                              required
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Trim Level"
                              value={carFormData.trimLevel || ""}
                              onChange={(e) =>
                                handleInputChange("trimLevel", e.target.value)
                              }
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Color"
                              value={carFormData.color || ""}
                              onChange={(e) =>
                                handleInputChange("color", e.target.value)
                              }
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Technical Specs */}
                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Technical Specifications</h6>
                      <div className="row">
                        <div className="col-md-4">
                          <div className="input-item">
                            <label>Fuel Type *</label>
                            <select
                              value={carFormData.fuelType}
                              onChange={(e) =>
                                handleInputChange("fuelType", e.target.value)
                              }
                              className="nice-select"
                              required
                            >
                              <option value="">Select Fuel Type</option>
                              <option value="GASOLINE">Gasoline</option>
                              <option value="DIESEL">Diesel</option>
                              <option value="HYBRID">Hybrid</option>
                              <option value="ELECTRIC">Electric</option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="input-item">
                            <label>Transmission *</label>
                            <select
                              value={carFormData.transmission}
                              onChange={(e) =>
                                handleInputChange(
                                  "transmission",
                                  e.target.value
                                )
                              }
                              className="nice-select"
                              required
                            >
                              <option value="">Select Transmission</option>
                              <option value="MANUAL">Manual</option>
                              <option value="AUTOMATIC">Automatic</option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="input-item">
                            <label>Condition *</label>
                            <select
                              value={carFormData.condition}
                              onChange={(e) =>
                                handleInputChange("condition", e.target.value)
                              }
                              className="nice-select"
                              required
                            >
                              <option value="">Select Condition</option>
                              <option value="NEW">New</option>
                              <option value="EXCELLENT">Excellent</option>
                              <option value="GOOD">Good</option>
                              <option value="NEEDS_REPAIR">Needs Repair</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Years & Mileage */}
                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Years & Mileage</h6>
                      <div className="row">
                        {["manufactureYear", "registrationYear", "mileage"].map(
                          (field, i) => (
                            <div key={i} className="col-md-4">
                              <div className="input-item input-item-textarea ltn__custom-icon">
                                <input
                                  type="text"
                                  placeholder={
                                    field === "mileage"
                                      ? "Mileage (km)"
                                      : field === "manufactureYear"
                                      ? "Manufacture Year"
                                      : "Registration Year"
                                  }
                                  value={(carFormData as any)[field] || ""}
                                  onChange={(e) =>
                                    handleInputChange(
                                      field as keyof CarFormData,
                                      e.target.value
                                    )
                                  }
                                />
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </div>

                    {/* Standard Features */}
                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Standard Features</h6>
                      <div className="row">
                        {STANDARD_FEATURES.map((feature) => (
                          <div key={feature} className="col-lg-4 col-md-6">
                            <label className="checkbox-item">
                              {feature}
                              <input
                                type="checkbox"
                                checked={carFormData.features.includes(feature)}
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

                    {/* Additional Information */}
                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Additional Information</h6>
                      <div className="input-item input-item-textarea ltn__custom-icon">
                        <textarea
                          placeholder="Reason for Selling"
                          rows={3}
                          value={carFormData.reasonForSelling || ""}
                          onChange={(e) =>
                            handleInputChange(
                              "reasonForSelling",
                              e.target.value
                            )
                          }
                        />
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
                              placeholder="Add custom feature"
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
                        {(carFormData.customFeatures || []).map(
                          (feature, i) => (
                            <span
                              key={i}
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
                                onClick={() => handleRemoveFeature(i)}
                                aria-label="Remove"
                              >
                                ×
                              </button>
                            </span>
                          )
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="btn-wrapper text-center--- mt-0">
                      <a
                        href="#"
                        className="btn theme-btn-1 btn-effect-1 text-uppercase"
                        onClick={(e) => {
                          e.preventDefault();
                          router.back();
                        }}
                      >
                        Back
                      </a>
                      <button
                        type="submit"
                        className="btn theme-btn-1 btn-effect-1 text-uppercase"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <MoonLoader size={20} />
                            Submitting...
                          </>
                        ) : (
                          "Submit Car Listing"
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

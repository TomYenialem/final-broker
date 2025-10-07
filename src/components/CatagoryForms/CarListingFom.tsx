"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Head from "next/head";
import Link from "next/link";
import { useListingsStore } from "@/store/listingsStore";
import { CarFormData } from "@/types/listings/car";

// Props for common form data passed from previous step
interface CarDetailsFormProps {
  commonFormData: {
    title: string;
    description: string;
    price: number;
    currency: string;
    status: string;
    province: string;
    municipality: string;
    neighborhood: string;
    videoUrl?: string;
  };
}

// Standard car features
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

export default function CarListingForm({
  commonFormData,
}: CarDetailsFormProps) {
  const router = useRouter();

  // Zustand store

  const carFormData = useListingsStore((state) => state.carFormData);
  const setCarFormData = useListingsStore((state) => state.setCarFormData);

  // Local state for current custom feature input
  const [currentFeature, setCurrentFeature] = useState("");

  // Generic input change handler
  const handleInputChange = (field: keyof CarFormData, value: any) => {
    setCarFormData({ [field]: value });
  };

  // Add custom feature
  const handleAddFeature = () => {
    const trimmedFeature = currentFeature.trim();
    if (trimmedFeature && !carFormData.features.includes(trimmedFeature)) {
      setCarFormData({ features: [...carFormData.features, trimmedFeature] });
      setCurrentFeature("");
    }
  };

  // Remove feature by index
  const handleRemoveFeature = (index: number) => {
    setCarFormData({
      features: carFormData.features.filter((_, i) => i !== index),
    });
  };

  // Toggle standard feature
  const handleStandardFeatureToggle = (feature: string) => {
    if (carFormData.features.includes(feature)) {
      setCarFormData({
        features: carFormData.features.filter((f) => f !== feature),
      });
    } else {
      setCarFormData({ features: [...carFormData.features, feature] });
    }
  };

  // Submit form
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const completeListingData = {
      ...commonFormData,
      category: "CAR",
      carDetails: carFormData,
    };

    console.log("Submitting car listing:", completeListingData);
    router.push("/listings?success=true");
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
        {/* Breadcrumb */}
        <div
          className="ltn__breadcrumb-area text-left bg-overlay-white-30 bg-image"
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
                            <i className="fas fa-home"></i>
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

        {/* Form */}
        <div className="ltn__appointment-area pt-115 pb-120">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <form onSubmit={handleSubmit}>
                  <div className="ltn__apartments-tab-content-inner">
                    {/* Basic Info */}
                    <h6>Basic Vehicle Information</h6>
                    <div className="row">
                      <div className="col-md-6">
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
                      <div className="col-md-6">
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

                    {/* Trim & Color */}
                    <div className="row">
                      <div className="col-md-6">
                        <input
                          type="text"
                          placeholder="Trim Level"
                          value={carFormData.trimLevel}
                          onChange={(e) =>
                            handleInputChange("trimLevel", e.target.value)
                          }
                        />
                      </div>
                      <div className="col-md-6">
                        <input
                          type="text"
                          placeholder="Color"
                          value={carFormData.color}
                          onChange={(e) =>
                            handleInputChange("color", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    {/* Technical Specs */}
                    <h6>Technical Specifications</h6>
                    <div className="row">
                      <div className="col-md-4">
                        <select
                          value={carFormData.fuelType}
                          onChange={(e) =>
                            handleInputChange("fuelType", e.target.value)
                          }
                          required
                        >
                          <option value="GASOLINE">Gasoline</option>
                          <option value="DIESEL">Diesel</option>
                          <option value="HYBRID">Hybrid</option>
                          <option value="ELECTRIC">Electric</option>
                        </select>
                      </div>
                      <div className="col-md-4">
                        <select
                          value={carFormData.transmission}
                          onChange={(e) =>
                            handleInputChange("transmission", e.target.value)
                          }
                          required
                        >
                          <option value="MANUAL">Manual</option>
                          <option value="AUTOMATIC">Automatic</option>
                        </select>
                      </div>
                      <div className="col-md-4">
                        <select
                          value={carFormData.condition}
                          onChange={(e) =>
                            handleInputChange("condition", e.target.value)
                          }
                          required
                        >
                          <option value="NEW">New</option>
                          <option value="EXCELLENT">Excellent</option>
                          <option value="GOOD">Good</option>
                          <option value="NEEDS_REPAIR">Needs Repair</option>
                        </select>
                      </div>
                    </div>

                    {/* Years & Mileage */}
                    <div className="row">
                      <div className="col-md-4">
                        <input
                          type="number"
                          placeholder="Manufacture Year"
                          value={carFormData.manufactureYear}
                          onChange={(e) =>
                            handleInputChange("manufactureYear", e.target.value)
                          }
                        />
                      </div>
                      <div className="col-md-4">
                        <input
                          type="number"
                          placeholder="Registration Year"
                          value={carFormData.registrationYear}
                          onChange={(e) =>
                            handleInputChange(
                              "registrationYear",
                              e.target.value
                            )
                          }
                        />
                      </div>
                      <div className="col-md-4">
                        <input
                          type="number"
                          placeholder="Mileage (km)"
                          value={carFormData.mileage}
                          onChange={(e) =>
                            handleInputChange("mileage", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    {/* Interior, Origin & Customs */}
                    <div className="row">
                      <div className="col-md-4">
                        <select
                          value={carFormData.interiorType}
                          onChange={(e) =>
                            handleInputChange("interiorType", e.target.value)
                          }
                        >
                          <option value="LEATHER">Leather</option>
                          <option value="FABRIC">Fabric</option>
                        </select>
                      </div>
                      <div className="col-md-4">
                        <select
                          value={carFormData.vehicleOrigin}
                          onChange={(e) =>
                            handleInputChange("vehicleOrigin", e.target.value)
                          }
                        >
                          <option value="EUROPE">Europe</option>
                          <option value="ASIA">Asia</option>
                          <option value="AMERICA">America</option>
                          <option value="AFRICA">Africa</option>
                        </select>
                      </div>
                      <div className="col-md-4">
                        <select
                          value={carFormData.customsStatus}
                          onChange={(e) =>
                            handleInputChange("customsStatus", e.target.value)
                          }
                        >
                          <option value="LEGALIZED">Legalized</option>
                          <option value="PENDING">Pending</option>
                          <option value="NOT_LEGALIZED">Not Legalized</option>
                        </select>
                      </div>
                    </div>

                    {/* Service History */}
                    <div className="row">
                      <div className="col-md-6">
                        <select
                          value={carFormData.serviceHistory.toString()}
                          onChange={(e) =>
                            handleInputChange(
                              "serviceHistory",
                              e.target.value === "true"
                            )
                          }
                        >
                          <option value="true">Has Service History</option>
                          <option value="false">No Service History</option>
                        </select>
                      </div>
                    </div>

                    {/* Reason for Selling */}
                    <h6>Additional Information</h6>
                    <textarea
                      placeholder="Reason for Selling"
                      value={carFormData.reasonForSelling}
                      onChange={(e) =>
                        handleInputChange("reasonForSelling", e.target.value)
                      }
                    />

                    {/* Features */}
                    <h6>Standard Features</h6>
                    {STANDARD_FEATURES.map((feature) => (
                      <label key={feature}>
                        <input
                          type="checkbox"
                          checked={carFormData.features.includes(feature)}
                          onChange={() => handleStandardFeatureToggle(feature)}
                        />
                        {feature}
                      </label>
                    ))}

                    <h6>Additional Custom Features</h6>
                    <input
                      type="text"
                      placeholder="Add custom feature"
                      value={currentFeature}
                      onChange={(e) => setCurrentFeature(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleAddFeature();
                        }
                      }}
                    />
                    <button type="button" onClick={handleAddFeature}>
                      Add Custom Feature
                    </button>

                    {/* Custom Features List */}
                    {carFormData.features
                      .filter((f) => !STANDARD_FEATURES.includes(f))
                      .map((feature, i) => (
                        <span key={i}>
                          {feature}
                          <button
                            type="button"
                            onClick={() => handleRemoveFeature(i)}
                          >
                            ×
                          </button>
                        </span>
                      ))}

                    {/* Actions */}
                    <div>
                      <button type="button" onClick={() => router.back()}>
                        Back
                      </button>
                      <button type="submit">Submit Car Listing</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

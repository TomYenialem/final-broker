"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Head from "next/head";
import Link from "next/link";
import { useListingsStore } from "@/store/listingsStore";
import {
  HouseFormData,
  HouseType,
  ConstructionQuality,
  WaterSource,
} from "@/types/listings/house";
import { useAddHouse } from "@/hooks/useHouses";
import toast from "react-hot-toast";
import { FaSpinner } from "react-icons/fa";
import { MoonLoader } from "react-spinners";

const SECURITY_FEATURES = [
  "Gated Community",
  "Security Guards",
  "CCTV Cameras",
  "Alarm System",
  "Perimeter Wall",
  "Electric Fence",
  "Intercom",
  "Motion Sensors",
];

const INTERIOR_FEATURES = [
  "Air Conditioning",
  "Ceiling Fans",
  "Built-in Wardrobes",
  "Walk-in Closet",
  "Modern Kitchen",
  "Granite Countertops",
  "Kitchen Island",
  "Pantry",
  "Laundry Room",
  "Storage Room",
  "Guest Bathroom",
  "En-suite Bathrooms",
  "Bathtub",
  "Shower Cabin",
  "Hot Water System",
  "Fireplace",
  "Wood Flooring",
  "Tile Flooring",
  "Marble Flooring",
  "High Ceilings",
];

const EXTERIOR_FEATURES = [
  "Swimming Pool",
  "Garden",
  "Terrace",
  "Balcony",
  "Garage",
  "Carport",
  "Parking Space",
  "Outdoor Kitchen",
  "BBQ Area",
  "Playground",
  "Sports Court",
  "Servant Quarters",
  "Guest House",
  "Paved Driveway",
  "Landscaped Garden",
];

export default function HouseListingForm() {
  const [currentFeature, setCurrentFeature] = useState("");
  const router = useRouter();

  const houseFormData = useListingsStore((state) => state.houseFormData);
  const setHouseFormData = useListingsStore((state) => state.setHouseFormData);
  const commonFormData = useListingsStore((state) => state.commonFormData);
  const resetForm = useListingsStore((state) => state.reset);
  const { mutate: addHouse, isLoading } = useAddHouse();

  const handleInputChange = (field: keyof HouseFormData, value: any) => {
    setHouseFormData({ [field]: value });
  };

  // Generic toggle for any feature category
  const handleFeatureToggle = (
    category:
      | "securityFeatures"
      | "interiorFeatures"
      | "exteriorFeatures"
      | "features",
    feature: string
  ) => {
    const features = houseFormData[category] || [];
    if (features.includes(feature)) {
      setHouseFormData({ [category]: features.filter((f) => f !== feature) });
    } else {
      setHouseFormData({ [category]: [...features, feature] });
    }
  };

  // Add a custom feature
  const handleAddCustomFeature = () => {
    if (!currentFeature.trim()) return;
    handleFeatureToggle("features", currentFeature.trim());
    setCurrentFeature("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    addHouse(
      { commonFormData, houseFormData },
      {
        onSuccess: (response: any) => {
          resetForm(); // Reset all form data after successful submission
          router.push("/dashboard/listings/house");
          toast.success(
            response?.message || "House listing added successfully!"
          );
        },
        onError: (error: any) => {
          toast.error(
            error?.response?.data?.message || "Failed to add house listing."
          );
        },
      }
    );
  };

  return (
    <>
      <Head>
        <title>Add House Details </title>
        <meta
          name="description"
          content="Add specific details for your house listing"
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
                  <h1 className="page-title">Add House Details</h1>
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
                      <li>House Details</li>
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
                    {/* Basic House Info */}
                    <div className="ltn__apartments-tab-content-inner">
                      <h6>Basic House Information</h6>
                      <div className="row">
                        <div className="col-md-6">
                          <div className="input-item">
                            <select
                              value={houseFormData.houseType}
                              onChange={(e) =>
                                handleInputChange("houseType", e.target.value)
                              }
                              className="nice-select"
                              required
                            >
                              <option value="">House Type *</option>
                              <option value={HouseType.DETACHED}>
                                Detached
                              </option>
                              <option value={HouseType.TOWNHOUSE}>
                                Townhouse
                              </option>
                              <option value={HouseType.VILLA}>Villa</option>
                              <option value={HouseType.APARTMENT}>
                                Apartment
                              </option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-item">
                            <select
                              value={houseFormData.constructionQuality}
                              onChange={(e) =>
                                handleInputChange(
                                  "constructionQuality",
                                  e.target.value
                                )
                              }
                              className="nice-select"
                              required
                            >
                              <option value="">Construction Quality *</option>
                              <option
                                value={ConstructionQuality.NEW_CONSTRUCTION}
                              >
                                New Construction
                              </option>
                              <option
                                value={ConstructionQuality.RECENTLY_RENOVATED}
                              >
                                Recently Renovated
                              </option>
                              <option
                                value={ConstructionQuality.GOOD_CONDITION}
                              >
                                Good Condition
                              </option>
                              <option
                                value={ConstructionQuality.NEEDS_RENOVATION}
                              >
                                Needs Renovation
                              </option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Size & Rooms */}
                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Size & Rooms</h6>
                      <div className="row">
                        <div className="col-md-3">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Plot Size (m²)"
                              value={houseFormData.plotSize || ""}
                              onChange={(e) =>
                                handleInputChange("plotSize", e.target.value)
                              }
                            />
                          </div>
                        </div>
                        <div className="col-md-3">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Living Area (m²) *"
                              value={houseFormData.livingArea}
                              onChange={(e) =>
                                handleInputChange("livingArea", e.target.value)
                              }
                              required
                            />
                          </div>
                        </div>
                        <div className="col-md-3">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Bedrooms *"
                              value={houseFormData.bedrooms}
                              onChange={(e) =>
                                handleInputChange("bedrooms", e.target.value)
                              }
                              required
                            />
                          </div>
                        </div>
                        <div className="col-md-3">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Bathrooms *"
                              value={houseFormData.bathrooms}
                              onChange={(e) =>
                                handleInputChange("bathrooms", e.target.value)
                              }
                              required
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Utilities */}
                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Utilities</h6>
                      <div className="row">
                        <div className="col-md-6">
                          <div className="input-item">
                            <select
                              value={houseFormData.waterSource}
                              onChange={(e) =>
                                handleInputChange("waterSource", e.target.value)
                              }
                              className="nice-select"
                            >
                              <option value="">Water Source</option>
                              <option value={WaterSource.PUBLIC_NETWORK}>
                                Public Network
                              </option>
                              <option value={WaterSource.PRIVATE_WELL}>
                                Private Well
                              </option>
                              <option value={WaterSource.BOTH}>Both</option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="row">
                            <div className="col-4">
                              <label className="checkbox-item">
                                Water Tank
                                <input
                                  type="checkbox"
                                  checked={houseFormData.hasWaterTank}
                                  onChange={(e) =>
                                    handleInputChange(
                                      "hasWaterTank",
                                      e.target.checked
                                    )
                                  }
                                />
                                <span className="checkmark"></span>
                              </label>
                            </div>
                            <div className="col-4">
                              <label className="checkbox-item">
                                Generator
                                <input
                                  type="checkbox"
                                  checked={houseFormData.hasGenerator}
                                  onChange={(e) =>
                                    handleInputChange(
                                      "hasGenerator",
                                      e.target.checked
                                    )
                                  }
                                />
                                <span className="checkmark"></span>
                              </label>
                            </div>
                            <div className="col-4">
                              <label className="checkbox-item">
                                Inverter
                                <input
                                  type="checkbox"
                                  checked={houseFormData.hasInverter}
                                  onChange={(e) =>
                                    handleInputChange(
                                      "hasInverter",
                                      e.target.checked
                                    )
                                  }
                                />
                                <span className="checkmark"></span>
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Distances */}
                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Distances (km)</h6>
                      <div className="row">
                        {[
                          "distanceToCityCenter",
                          "distanceToSchools",
                          "distanceToHospitals",
                          "distanceToSupermarkets",
                        ].map((field, i) => (
                          <div key={i} className="col-md-3">
                            <div className="input-item input-item-textarea ltn__custom-icon">
                              <input
                                type="text"
                                placeholder={
                                  field === "distanceToCityCenter"
                                    ? "City Center"
                                    : field === "distanceToSchools"
                                    ? "Schools"
                                    : field === "distanceToHospitals"
                                    ? "Hospitals"
                                    : "Supermarkets"
                                }
                                value={(houseFormData as any)[field] || ""}
                                onChange={(e) =>
                                  handleInputChange(
                                    field as keyof HouseFormData,
                                    e.target.value
                                  )
                                }
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Security Features */}
                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Security Features</h6>
                      <div className="row">
                        {SECURITY_FEATURES.map((feature) => (
                          <div key={feature} className="col-lg-4 col-md-6">
                            <label className="checkbox-item">
                              {feature}
                              <input
                                type="checkbox"
                                checked={houseFormData.securityFeatures.includes(
                                  feature
                                )}
                                onChange={() =>
                                  handleFeatureToggle(
                                    "securityFeatures",
                                    feature
                                  )
                                }
                              />
                              <span className="checkmark"></span>
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Interior Features */}
                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Interior Features</h6>
                      <div className="row">
                        {INTERIOR_FEATURES.map((feature) => (
                          <div key={feature} className="col-lg-4 col-md-6">
                            <label className="checkbox-item">
                              {feature}
                              <input
                                type="checkbox"
                                checked={houseFormData.interiorFeatures.includes(
                                  feature
                                )}
                                onChange={() =>
                                  handleFeatureToggle(
                                    "interiorFeatures",
                                    feature
                                  )
                                }
                              />
                              <span className="checkmark"></span>
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Exterior Features */}
                    <div className="ltn__apartments-tab-content-inner mt-40 mb-5">
                      <h6>Exterior Features</h6>
                      <div className="row">
                        {EXTERIOR_FEATURES.map((feature) => (
                          <div key={feature} className="col-lg-4 col-md-6">
                            <label className="checkbox-item">
                              {feature}
                              <input
                                type="checkbox"
                                checked={houseFormData.exteriorFeatures.includes(
                                  feature
                                )}
                                onChange={() =>
                                  handleFeatureToggle(
                                    "exteriorFeatures",
                                    feature
                                  )
                                }
                              />
                              <span className="checkmark"></span>
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-3">
                      <h6>Custom Features</h6>
                      <div className="row">
                        <div className="col-md-8">
                          <input
                            type="text"
                            value={currentFeature}
                            onChange={(e) => setCurrentFeature(e.target.value)}
                            onKeyPress={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                handleAddCustomFeature();
                              }
                            }}
                            placeholder="Add custom feature"
                            className="input-item"
                          />
                        </div>
                        <div className="col-md-4">
                          <button
                            type="button"
                            className="btn theme-btn-1 w-100"
                            onClick={handleAddCustomFeature}
                          >
                            Add
                          </button>
                        </div>
                      </div>

                      <div className="mt-2 d-flex flex-wrap gap-2">
                        {houseFormData.features?.map((feature, i) => (
                          <span
                            key={i}
                            className="badge bg-primary d-flex align-items-center"
                          >
                            {feature}
                            <button
                              type="button"
                              onClick={() =>
                                handleFeatureToggle("features", feature)
                              }
                              style={{
                                background: "none",
                                border: "none",
                                color: "white",
                                cursor: "pointer",
                                marginLeft: "4px",
                              }}
                            >
                              ×
                            </button>
                          </span>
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
                          value={houseFormData.reasonForSelling || ""}
                          onChange={(e) =>
                            handleInputChange(
                              "reasonForSelling",
                              e.target.value
                            )
                          }
                        />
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
                          "Submit House Listing"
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
    </>
  );
}

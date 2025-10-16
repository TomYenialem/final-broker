

import { useState } from "react";
import { useRouter } from "next/navigation";
import Head from "next/head";
import Link from "next/link";
import { useListingsStore } from "@/store/listingsStore";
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
import { useAddLand } from "@/hooks/useLands";
import toast from "react-hot-toast";
import { FaSpinner } from "react-icons/fa";

const STANDARD_FEATURES = [
  "Fenced Boundary",
  "Electricity Available",
  "Water Supply Connected",
  "Proper Drainage",
  "Nearby Main Road",
  "Good Soil Quality",
  "Flat Terrain",
  "Legal Title Deed",
  "Surveyed Plot",
  "Zoned for Development",
  "Public Transport Access",
  "Nearby Schools",
  "Nearby Hospitals",
  "Internet Access",
  "Green Zone / Eco-friendly Area",
  "Secure Neighborhood",
  "Nearby Shopping Centers",
  "Drainage System Installed",
  "Rainwater Harvesting System",
  "Utility Access Road",
];

export default function LandListingForm() {
  const router = useRouter();

  const landFormData = useListingsStore((state) => state.landFormData);
  const setLandFormData = useListingsStore((state) => state.setLandFormData);
  const commonFormData = useListingsStore((state) => state.commonFormData);
  const { mutate: addLand, isLoading } = useAddLand();

  const [currentFeature, setCurrentFeature] = useState("");
  const [customFeatures, setCustomFeatures] = useState<string[]>([]);
  const [additionalInfo, setAdditionalInfo] = useState("");

  const handleInputChange = (field: keyof LandFormData, value: any) => {
    setLandFormData({ [field]: value });
  };

  const handleStandardFeatureToggle = (feature: string) => {
    const updated = landFormData.features.includes(feature)
      ? landFormData.features.filter((f) => f !== feature)
      : [...landFormData.features, feature];
    handleInputChange("features", updated);
  };

  const handleAddFeature = () => {
    if (
      currentFeature.trim() &&
      !STANDARD_FEATURES.includes(currentFeature) &&
      !landFormData.features.includes(currentFeature)
    ) {
      handleInputChange("features", [...landFormData.features, currentFeature]);
      setCurrentFeature("");
    }
  };

  const handleRemoveFeature = (index: number) => {
    const updated = landFormData.features.filter((_, i) => i !== index);
    handleInputChange("features", updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    addLand(
      { commonFormData, landFormData },
      {
        onSuccess: (response: any) => {
          router.push("/listings/my-listings");
          toast.success(
            response?.message || "Land listing added successfully!"
          );
        },
        onError: (error: any) => {
          toast.error(
            error?.response?.data?.message || "Failed to add land listing."
          );
        },
      }
    );
  };

  const isAgricultural = landFormData.landPurpose === LandPurpose.AGRICULTURAL;
  const isResidentialOrCommercial =
    landFormData.landPurpose === LandPurpose.RESIDENTIAL ||
    landFormData.landPurpose === LandPurpose.COMMERCIAL ||
    landFormData.landPurpose === LandPurpose.MIXED_USE;

  return (
    <>
      <Head>
        <title>Add Land Details - Quarter</title>
        <meta
          name="description"
          content="Add specific details for your land listing"
        />
      </Head>

      <div className="body-wrapper">
        {/* BREADCRUMB AREA START */}
        <div
          className="ltn__breadcrumb-area text-left bg-overlay-white-30 bg-image"
          data-bs-bg="img/bg/14.jpg"
        >
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="ltn__breadcrumb-inner">
                  <h1 className="page-title">Add Land Details</h1>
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
                      <li>Land Details</li>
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
                    {/* ---------------- Existing Sections ---------------- */}
                    {/* KEEP YOUR EXISTING CODE EXACTLY AS IS HERE */}

                    {/* ✅ Standard Features */}
                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Standard Features</h6>
                      <div className="row">
                        {STANDARD_FEATURES.map((feature) => (
                          <div key={feature} className="col-lg-4 col-md-6">
                            <label className="checkbox-item">
                              {feature}
                              <input
                                type="checkbox"
                                checked={landFormData.features.includes(
                                  feature
                                )}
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

                    {/* ✅ Additional Information */}
                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Additional Information</h6>
                      <div className="input-item input-item-textarea ltn__custom-icon">
                        <textarea
                          placeholder="Provide any additional land details (e.g., location notes, legal info, environmental info)"
                          rows={4}
                          value={additionalInfo}
                          onChange={(e) => setAdditionalInfo(e.target.value)}
                        />
                      </div>
                    </div>

                    {/* ✅ Custom Features Section */}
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
                        {landFormData.features
                          .filter((f) => !STANDARD_FEATURES.includes(f))
                          .map((feature, i) => (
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
                          ))}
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
                            <FaSpinner className="spinner me-2" />
                            Submitting...
                          </>
                        ) : (
                          "Submit Land Listing"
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


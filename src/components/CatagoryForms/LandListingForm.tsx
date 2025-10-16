"use client";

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

export default function LandListingForm() {
  const router = useRouter();

  const landFormData = useListingsStore((state) => state.landFormData);
  const setLandFormData = useListingsStore((state) => state.setLandFormData);
  const commonFormData = useListingsStore((state) => state.commonFormData);
  const { mutate: addLand, isLoading } = useAddLand();

  const handleInputChange = (field: keyof LandFormData, value: any) => {
    setLandFormData({ [field]: value });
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
                    {/* Basic Land Info */}
                    <div className="ltn__apartments-tab-content-inner">
                      <h6>Basic Land Information</h6>
                      <div className="row">
                        <div className="col-md-4">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Total Area *"
                              value={landFormData.totalArea}
                              onChange={(e) =>
                                handleInputChange("totalArea", e.target.value)
                              }
                              required
                            />
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="input-item">
                            <select
                              value={landFormData.areaUnit}
                              onChange={(e) =>
                                handleInputChange("areaUnit", e.target.value)
                              }
                              className="nice-select"
                              required
                            >
                              <option value="">Area Unit *</option>
                              <option value={AreaUnit.SQUARE_METERS}>
                                Square Meters (m²)
                              </option>
                              <option value={AreaUnit.HECTARES}>
                                Hectares (ha)
                              </option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="input-item">
                            <select
                              value={landFormData.landPurpose}
                              onChange={(e) =>
                                handleInputChange("landPurpose", e.target.value)
                              }
                              className="nice-select"
                              required
                            >
                              <option value="">Land Purpose *</option>
                              <option value={LandPurpose.AGRICULTURAL}>
                                Agricultural
                              </option>
                              <option value={LandPurpose.RESIDENTIAL}>
                                Residential
                              </option>
                              <option value={LandPurpose.COMMERCIAL}>
                                Commercial
                              </option>
                              <option value={LandPurpose.MIXED_USE}>
                                Mixed Use
                              </option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Topography & Documentation */}
                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Topography & Documentation</h6>
                      <div className="row">
                        <div className="col-md-4">
                          <div className="input-item">
                            <select
                              value={landFormData.topography}
                              onChange={(e) =>
                                handleInputChange("topography", e.target.value)
                              }
                              className="nice-select"
                            >
                              <option value="">Topography</option>
                              <option value={Topography.FLAT}>Flat</option>
                              <option value={Topography.SLOPED}>Sloped</option>
                              <option value={Topography.HILLY}>Hilly</option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="input-item">
                            <select
                              value={landFormData.documentType}
                              onChange={(e) =>
                                handleInputChange(
                                  "documentType",
                                  e.target.value
                                )
                              }
                              className="nice-select"
                            >
                              <option value="">Document Type</option>
                              <option value={DocumentType.TITLE_DEED}>
                                Title Deed
                              </option>
                              <option value={DocumentType.SURFACE_RIGHT}>
                                Surface Right
                              </option>
                              <option value={DocumentType.ASSIGNMENT_CONTRACT}>
                                Assignment Contract
                              </option>
                              <option value={DocumentType.LAND_USE_LICENSE}>
                                Land Use License
                              </option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Distance from Main Road (km)"
                              value={landFormData.distanceFromMainRoad || ""}
                              onChange={(e) =>
                                handleInputChange(
                                  "distanceFromMainRoad",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                        </div>
                      </div>
                      <div className="row mt-3">
                        <div className="col-md-4">
                          <label className="checkbox-item">
                            Is Demarcated
                            <input
                              type="checkbox"
                              checked={landFormData.isDemarcated}
                              onChange={(e) =>
                                handleInputChange(
                                  "isDemarcated",
                                  e.target.checked
                                )
                              }
                            />
                            <span className="checkmark"></span>
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Agricultural Specific */}
                    {isAgricultural && (
                      <div className="ltn__apartments-tab-content-inner mt-40">
                        <h6>Agricultural Information</h6>
                        <div className="row">
                          <div className="col-md-6">
                            <div className="input-item input-item-textarea ltn__custom-icon">
                              <input
                                type="text"
                                placeholder="Water Source"
                                value={landFormData.waterSource || ""}
                                onChange={(e) =>
                                  handleInputChange(
                                    "waterSource",
                                    e.target.value
                                  )
                                }
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="input-item">
                              <select
                                value={landFormData.soilType}
                                onChange={(e) =>
                                  handleInputChange("soilType", e.target.value)
                                }
                                className="nice-select"
                              >
                                <option value="">Soil Type</option>
                                <option value={SoilType.SANDY}>Sandy</option>
                                <option value={SoilType.CLAY}>Clay</option>
                                <option value={SoilType.LOAMY}>Loamy</option>
                              </select>
                            </div>
                          </div>
                        </div>
                        <div className="row mt-3">
                          <div className="col-md-6">
                            <div className="input-item input-item-textarea ltn__custom-icon">
                              <textarea
                                placeholder="Previous Use"
                                rows={3}
                                value={landFormData.previousUse || ""}
                                onChange={(e) =>
                                  handleInputChange(
                                    "previousUse",
                                    e.target.value
                                  )
                                }
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="input-item input-item-textarea ltn__custom-icon">
                              <textarea
                                placeholder="Agricultural Support Available"
                                rows={3}
                                value={landFormData.agriculturalSupport || ""}
                                onChange={(e) =>
                                  handleInputChange(
                                    "agriculturalSupport",
                                    e.target.value
                                  )
                                }
                              />
                            </div>
                          </div>
                        </div>
                        <div className="row mt-3">
                          <div className="col-md-6">
                            <div className="input-item input-item-textarea ltn__custom-icon">
                              <textarea
                                placeholder="Climate Information"
                                rows={3}
                                value={landFormData.climateInfo || ""}
                                onChange={(e) =>
                                  handleInputChange(
                                    "climateInfo",
                                    e.target.value
                                  )
                                }
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <label className="checkbox-item">
                              Has Irrigation System
                              <input
                                type="checkbox"
                                checked={landFormData.hasIrrigationSystem}
                                onChange={(e) =>
                                  handleInputChange(
                                    "hasIrrigationSystem",
                                    e.target.checked
                                  )
                                }
                              />
                              <span className="checkmark"></span>
                            </label>
                            <label className="checkbox-item mt-3">
                              Soil Tested
                              <input
                                type="checkbox"
                                checked={landFormData.soilTested}
                                onChange={(e) =>
                                  handleInputChange(
                                    "soilTested",
                                    e.target.checked
                                  )
                                }
                              />
                              <span className="checkmark"></span>
                            </label>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Residential/Commercial Specific */}
                    {isResidentialOrCommercial && (
                      <div className="ltn__apartments-tab-content-inner mt-40">
                        <h6>Utility & Zoning Information</h6>
                        <div className="row">
                          <div className="col-md-6">
                            <div className="input-item">
                              <select
                                value={landFormData.zoningType}
                                onChange={(e) =>
                                  handleInputChange(
                                    "zoningType",
                                    e.target.value
                                  )
                                }
                                className="nice-select"
                              >
                                <option value="">Zoning Type</option>
                                <option value={ZoningType.RESIDENTIAL}>
                                  Residential
                                </option>
                                <option value={ZoningType.COMMERCIAL}>
                                  Commercial
                                </option>
                                <option value={ZoningType.INDUSTRIAL}>
                                  Industrial
                                </option>
                                <option value={ZoningType.MIXED_USE}>
                                  Mixed Use
                                </option>
                              </select>
                            </div>
                          </div>
                        </div>
                        <div className="row mt-3">
                          <div className="col-md-4">
                            <div className="input-item">
                              <select
                                value={landFormData.electricityAccess}
                                onChange={(e) =>
                                  handleInputChange(
                                    "electricityAccess",
                                    e.target.value
                                  )
                                }
                                className="nice-select"
                              >
                                <option value="">Electricity Access</option>
                                <option value={UtilityAccess.CONNECTED}>
                                  Connected
                                </option>
                                <option value={UtilityAccess.NEARBY}>
                                  Nearby
                                </option>
                                <option value={UtilityAccess.FEASIBLE}>
                                  Feasible
                                </option>
                                <option value={UtilityAccess.NOT_AVAILABLE}>
                                  Not Available
                                </option>
                              </select>
                            </div>
                          </div>
                          <div className="col-md-4">
                            <div className="input-item">
                              <select
                                value={landFormData.waterAccess}
                                onChange={(e) =>
                                  handleInputChange(
                                    "waterAccess",
                                    e.target.value
                                  )
                                }
                                className="nice-select"
                              >
                                <option value="">Water Access</option>
                                <option value={UtilityAccess.CONNECTED}>
                                  Connected
                                </option>
                                <option value={UtilityAccess.NEARBY}>
                                  Nearby
                                </option>
                                <option value={UtilityAccess.FEASIBLE}>
                                  Feasible
                                </option>
                                <option value={UtilityAccess.NOT_AVAILABLE}>
                                  Not Available
                                </option>
                              </select>
                            </div>
                          </div>
                          <div className="col-md-4">
                            <div className="input-item">
                              <select
                                value={landFormData.sanitationAccess}
                                onChange={(e) =>
                                  handleInputChange(
                                    "sanitationAccess",
                                    e.target.value
                                  )
                                }
                                className="nice-select"
                              >
                                <option value="">Sanitation Access</option>
                                <option value={UtilityAccess.CONNECTED}>
                                  Connected
                                </option>
                                <option value={UtilityAccess.NEARBY}>
                                  Nearby
                                </option>
                                <option value={UtilityAccess.FEASIBLE}>
                                  Feasible
                                </option>
                                <option value={UtilityAccess.NOT_AVAILABLE}>
                                  Not Available
                                </option>
                              </select>
                            </div>
                          </div>
                        </div>
                        <div className="row mt-3">
                          <div className="col-md-12">
                            <div className="input-item input-item-textarea ltn__custom-icon">
                              <textarea
                                placeholder="Security Information"
                                rows={3}
                                value={landFormData.securityInfo || ""}
                                onChange={(e) =>
                                  handleInputChange(
                                    "securityInfo",
                                    e.target.value
                                  )
                                }
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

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

"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import { authApiClient } from "@/lib/authApiClient";
import toast from "react-hot-toast";
import { FaSpinner } from "react-icons/fa";

export default function EditLandListingPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingImages, setIsUploadingImages] = useState(false);
  const [deletingImage, setDeletingImage] = useState<string | null>(null);

  // Basic fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [currency, setCurrency] = useState("AOA");
  const [status, setStatus] = useState("ACTIVE");
  const [province, setProvince] = useState("");
  const [municipality, setMunicipality] = useState("");
  const [neighborhood, setNeighborhood] = useState("");
  const [images, setImages] = useState<string[]>([]);

  // Land details
  const [totalArea, setTotalArea] = useState("");
  const [areaUnit, setAreaUnit] = useState("SQUARE_METERS");
  const [topography, setTopography] = useState("");
  const [landPurpose, setLandPurpose] = useState("");
  const [distanceFromMainRoad, setDistanceFromMainRoad] = useState("");
  const [isDemarcated, setIsDemarcated] = useState(false);
  const [documentType, setDocumentType] = useState("");

  // Agricultural fields
  const [waterSource, setWaterSource] = useState("");
  const [hasIrrigationSystem, setHasIrrigationSystem] = useState(false);
  const [soilType, setSoilType] = useState("");
  const [soilTested, setSoilTested] = useState(false);
  const [previousUse, setPreviousUse] = useState("");
  const [agriculturalSupport, setAgriculturalSupport] = useState("");
  const [climateInfo, setClimateInfo] = useState("");

  // Residential/Commercial fields
  const [zoningType, setZoningType] = useState("");
  const [electricityAccess, setElectricityAccess] = useState("");
  const [waterAccess, setWaterAccess] = useState("");
  const [sanitationAccess, setSanitationAccess] = useState("");
  const [securityInfo, setSecurityInfo] = useState("");

  const [additionalInformation, setAdditionalInformation] = useState("");

  const backendBaseUrl = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"
  ).replace("/api", "");

  useEffect(() => {
    fetchListing();
  }, [id]);

  const fetchListing = async () => {
    try {
      const response = await authApiClient.get(`/land-listings/${id}`);
      const listing = response.data;

      // Set basic fields
      setTitle(listing.title || "");
      setDescription(listing.description || "");
      setPrice(listing.price?.toString() || "");
      setCurrency(listing.currency || "AOA");
      setStatus(listing.status || "ACTIVE");
      setProvince(listing.province || "");
      setMunicipality(listing.municipality || "");
      setNeighborhood(listing.neighborhood || "");
      setImages(listing.images || []);

      // Set land details
      const landDetails = listing.landDetails;
      if (landDetails) {
        setTotalArea(landDetails.totalArea?.toString() || "");
        setAreaUnit(landDetails.areaUnit || "SQUARE_METERS");
        setTopography(landDetails.topography || "");
        setLandPurpose(landDetails.landPurpose || "");
        setDistanceFromMainRoad(
          landDetails.distanceFromMainRoad?.toString() || ""
        );
        setIsDemarcated(landDetails.isDemarcated || false);
        setDocumentType(landDetails.documentType || "");

        // Agricultural fields
        setWaterSource(landDetails.waterSource || "");
        setHasIrrigationSystem(landDetails.hasIrrigationSystem || false);
        setSoilType(landDetails.soilType || "");
        setSoilTested(landDetails.soilTested || false);
        setPreviousUse(landDetails.previousUse || "");
        setAgriculturalSupport(landDetails.agriculturalSupport || "");
        setClimateInfo(landDetails.climateInfo || "");

        // Residential/Commercial fields
        setZoningType(landDetails.zoningType || "");
        setElectricityAccess(landDetails.electricityAccess || "");
        setWaterAccess(landDetails.waterAccess || "");
        setSanitationAccess(landDetails.sanitationAccess || "");
        setSecurityInfo(landDetails.securityInfo || "");

        setAdditionalInformation(landDetails.additionalInformation || "");
      }
    } catch (error: any) {
      console.error("Error fetching listing:", error);
      toast.error("Failed to load listing");
      router.push("/dashboard");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      await authApiClient.patch(`/land-listings/${id}`, {
        title,
        description,
        price: parseFloat(price),
        currency,
        status,
        province,
        municipality,
        neighborhood,
        landDetails: {
          totalArea: totalArea ? parseFloat(totalArea) : undefined,
          areaUnit,
          topography: topography || undefined,
          landPurpose,
          distanceFromMainRoad: distanceFromMainRoad
            ? parseFloat(distanceFromMainRoad)
            : undefined,
          isDemarcated,
          documentType: documentType || undefined,
          waterSource: waterSource || undefined,
          hasIrrigationSystem,
          soilType: soilType || undefined,
          soilTested,
          previousUse: previousUse || undefined,
          agriculturalSupport: agriculturalSupport || undefined,
          climateInfo: climateInfo || undefined,
          zoningType: zoningType || undefined,
          electricityAccess: electricityAccess || undefined,
          waterAccess: waterAccess || undefined,
          sanitationAccess: sanitationAccess || undefined,
          securityInfo: securityInfo || undefined,
          additionalInformation: additionalInformation || undefined,
        },
      });

      toast.success("Listing updated successfully!");
      router.push(`/listings/${id}`);
    } catch (error: any) {
      console.error("Error updating listing:", error);
      toast.error(error?.response?.data?.message || "Failed to update listing");
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddImages = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploadingImages(true);
    try {
      const formData = new FormData();
      Array.from(files).forEach((file) => {
        formData.append("files", file);
      });

      await authApiClient.patch(`/land-listings/${id}/media/add`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      await fetchListing();
      toast.success("Images added successfully!");
    } catch (error: any) {
      console.error("Error adding images:", error);
      toast.error(error?.response?.data?.message || "Failed to add images");
    } finally {
      setIsUploadingImages(false);
      e.target.value = "";
    }
  };

  const handleDeleteImage = async (imageUrl: string) => {
    const filename = imageUrl.split("/").pop();
    if (!filename) return;

    setDeletingImage(filename);
    try {
      await authApiClient.delete(`/land-listings/${id}/media/${filename}`);
      setImages(images.filter((img) => !img.includes(filename)));
      toast.success("Image deleted successfully!");
    } catch (error: any) {
      console.error("Error deleting image:", error);
      toast.error(error?.response?.data?.message || "Failed to delete image");
    } finally {
      setDeletingImage(null);
    }
  };

  if (isLoading) {
    return (
      <ProtectedRoute>
        <div className="container py-5 text-center">
          <FaSpinner className="spinner" size={40} />
          <p className="mt-3">Loading listing...</p>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="body-wrapper">
        {/* BREADCRUMB */}
        <div className="ltn__breadcrumb-area text-left bg-overlay-white-30 bg-image">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="ltn__breadcrumb-inner">
                  <h1 className="page-title">Edit Land Listing</h1>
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
                        <Link href="/dashboard">Dashboard</Link>
                      </li>
                      <li>Edit Land Listing</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FORM */}
        <div className="ltn__appointment-area pb-120">
          <div className="container">
            <form onSubmit={handleSave}>
              <div className="row">
                <div className="col-lg-12">
                  <div className="ltn__form-box contact-form-box box-shadow white-bg">
                    <h4 className="title-2">
                      <i className="fas fa-tree me-2"></i>
                      Edit Land Listing
                    </h4>

                    <div className="ltn__apartments-tab-content-inner">
                      <h6>Listing Description</h6>
                      <div className="row">
                        <div className="col-md-12">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="*Title (mandatory)"
                              value={title}
                              onChange={(e) => setTitle(e.target.value)}
                              required
                            />
                          </div>
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <textarea
                              placeholder="*Description (mandatory)"
                              value={description}
                              onChange={(e) => setDescription(e.target.value)}
                              rows={4}
                            />
                          </div>
                        </div>
                      </div>

                      <h6>Listing Price</h6>
                      <div className="row">
                        <div className="col-md-6">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="*Price (only numbers)"
                              value={price}
                              onChange={(e) => setPrice(e.target.value)}
                              required
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-item">
                            <select
                              className="nice-select"
                              value={currency}
                              onChange={(e) => setCurrency(e.target.value)}
                            >
                              <option value="AOA">AOA</option>
                              <option value="USD">USD</option>
                              <option value="EUR">EUR</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      <h6>Listing Status & Location</h6>
                      <div className="row">
                        <div className="col-md-6">
                          <div className="input-item">
                            <select
                              className="nice-select"
                              value={status}
                              onChange={(e) => setStatus(e.target.value)}
                            >
                              <option value="ACTIVE">Active</option>
                              <option value="SOLD">Sold</option>
                              <option value="PENDING">Pending</option>
                              <option value="EXPIRED">Expired</option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Province"
                              value={province}
                              onChange={(e) => setProvince(e.target.value)}
                            />
                          </div>
                        </div>
                        <div className="col-md-12">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Municipality"
                              value={municipality}
                              onChange={(e) => setMunicipality(e.target.value)}
                            />
                          </div>
                        </div>
                        <div className="col-md-12">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Neighborhood"
                              value={neighborhood}
                              onChange={(e) => setNeighborhood(e.target.value)}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Land Details</h6>
                      <div className="row">
                        <div className="col-md-6">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Total Area *"
                              value={totalArea}
                              onChange={(e) => setTotalArea(e.target.value)}
                              required
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-item">
                            <select
                              className="nice-select"
                              value={areaUnit}
                              onChange={(e) => setAreaUnit(e.target.value)}
                            >
                              <option value="SQUARE_METERS">
                                Square Meters
                              </option>
                              <option value="HECTARES">Hectares</option>
                              <option value="ACRES">Acres</option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-item">
                            <select
                              className="nice-select"
                              value={topography}
                              onChange={(e) => setTopography(e.target.value)}
                            >
                              <option value="">Topography</option>
                              <option value="FLAT">Flat</option>
                              <option value="SLIGHTLY_HILLY">
                                Slightly Hilly
                              </option>
                              <option value="HILLY">Hilly</option>
                              <option value="MOUNTAINOUS">Mountainous</option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-item">
                            <select
                              className="nice-select"
                              value={landPurpose}
                              onChange={(e) => setLandPurpose(e.target.value)}
                            >
                              <option value="">Land Purpose *</option>
                              <option value="RESIDENTIAL">Residential</option>
                              <option value="COMMERCIAL">Commercial</option>
                              <option value="INDUSTRIAL">Industrial</option>
                              <option value="AGRICULTURAL">Agricultural</option>
                              <option value="MIXED_USE">Mixed Use</option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Distance from Main Road (meters)"
                              value={distanceFromMainRoad}
                              onChange={(e) =>
                                setDistanceFromMainRoad(e.target.value)
                              }
                            />
                      </div>
                    </div>
                        <div className="col-md-6">
                        <label className="checkbox-item">
                            Is Demarcated
                          <input
                            type="checkbox"
                              checked={isDemarcated}
                            onChange={(e) =>
                                setIsDemarcated(e.target.checked)
                            }
                          />
                          <span className="checkmark"></span>
                        </label>
                      </div>
                        <div className="col-md-6">
                          <div className="input-item">
                            <select
                              className="nice-select"
                              value={documentType}
                              onChange={(e) => setDocumentType(e.target.value)}
                            >
                              <option value="">Document Type</option>
                              <option value="TITLE_DEED">Title Deed</option>
                              <option value="LEASE">Lease</option>
                              <option value="PERMIT">Permit</option>
                              <option value="OTHER">Other</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>

                    <h4 className="title-2 mt-4">Agricultural Fields</h4>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="input-item input-item-textarea ltn__custom-icon">
                          <input
                            type="text"
                            placeholder="Water Source"
                            value={waterSource}
                            onChange={(e) => setWaterSource(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <label className="checkbox-item">
                          Has Irrigation System
                          <input
                            type="checkbox"
                            checked={hasIrrigationSystem}
                            onChange={(e) =>
                              setHasIrrigationSystem(e.target.checked)
                            }
                          />
                          <span className="checkmark"></span>
                        </label>
                      </div>
                      <div className="col-md-6">
                        <div className="input-item">
                          <select
                            className="nice-select"
                            value={soilType}
                            onChange={(e) => setSoilType(e.target.value)}
                          >
                            <option value="">Soil Type</option>
                            <option value="SANDY">Sandy</option>
                            <option value="CLAY">Clay</option>
                            <option value="LOAMY">Loamy</option>
                            <option value="ROCKY">Rocky</option>
                            <option value="MIXED">Mixed</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <label className="checkbox-item">
                          Soil Tested
                          <input
                            type="checkbox"
                            checked={soilTested}
                            onChange={(e) => setSoilTested(e.target.checked)}
                          />
                          <span className="checkmark"></span>
                        </label>
                      </div>
                      <div className="col-md-12">
                        <div className="input-item input-item-textarea ltn__custom-icon">
                          <textarea
                            placeholder="Previous Use"
                            value={previousUse}
                            onChange={(e) => setPreviousUse(e.target.value)}
                            rows={2}
                          />
                        </div>
                      </div>
                      <div className="col-md-12">
                        <div className="input-item input-item-textarea ltn__custom-icon">
                          <textarea
                            placeholder="Agricultural Support"
                            value={agriculturalSupport}
                            onChange={(e) =>
                              setAgriculturalSupport(e.target.value)
                            }
                            rows={2}
                          />
                        </div>
                      </div>
                      <div className="col-md-12">
                        <div className="input-item input-item-textarea ltn__custom-icon">
                          <textarea
                            placeholder="Climate Info"
                            value={climateInfo}
                            onChange={(e) => setClimateInfo(e.target.value)}
                            rows={2}
                          />
                        </div>
                      </div>
                    </div>

                    <h4 className="title-2 mt-4">
                      Residential/Commercial Fields
                    </h4>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="input-item">
                          <select
                            className="nice-select"
                            value={zoningType}
                            onChange={(e) => setZoningType(e.target.value)}
                          >
                            <option value="">Zoning Type</option>
                            <option value="RESIDENTIAL">Residential</option>
                            <option value="COMMERCIAL">Commercial</option>
                            <option value="INDUSTRIAL">Industrial</option>
                            <option value="MIXED">Mixed</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="input-item">
                          <select
                            className="nice-select"
                            value={electricityAccess}
                            onChange={(e) =>
                              setElectricityAccess(e.target.value)
                            }
                          >
                            <option value="">Electricity Access</option>
                            <option value="CONNECTED">Connected</option>
                            <option value="NEARBY">Nearby</option>
                            <option value="NOT_AVAILABLE">Not Available</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="input-item">
                          <select
                            className="nice-select"
                            value={waterAccess}
                            onChange={(e) => setWaterAccess(e.target.value)}
                          >
                            <option value="">Water Access</option>
                            <option value="CONNECTED">Connected</option>
                            <option value="NEARBY">Nearby</option>
                            <option value="NOT_AVAILABLE">Not Available</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="input-item">
                          <select
                            className="nice-select"
                            value={sanitationAccess}
                            onChange={(e) =>
                              setSanitationAccess(e.target.value)
                            }
                          >
                            <option value="">Sanitation Access</option>
                            <option value="CONNECTED">Connected</option>
                            <option value="NEARBY">Nearby</option>
                            <option value="NOT_AVAILABLE">Not Available</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-md-12">
                        <div className="input-item input-item-textarea ltn__custom-icon">
                          <textarea
                            placeholder="Security Info"
                            value={securityInfo}
                            onChange={(e) => setSecurityInfo(e.target.value)}
                            rows={2}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Additional Information</h6>
                      <div className="row">
                      <div className="col-md-12">
                        <div className="input-item input-item-textarea ltn__custom-icon">
                          <textarea
                            placeholder="Additional Information"
                            value={additionalInformation}
                            onChange={(e) =>
                              setAdditionalInformation(e.target.value)
                            }
                            rows={3}
                          />
                          </div>
                        </div>
                      </div>
                    </div>

                    <h4 className="title-2 mt-4">Images</h4>
                    <div className="row mb-3">
                      {images.map((image, index) => (
                        <div key={index} className="col-md-3 mb-3">
                          <div style={{ position: "relative" }}>
                            <img
                              src={`${backendBaseUrl}${image}`}
                              alt={`Image ${index + 1}`}
                              style={{
                                width: "100%",
                                height: "150px",
                                objectFit: "cover",
                                borderRadius: "4px",
                              }}
                            />
                            <button
                              type="button"
                              onClick={() => handleDeleteImage(image)}
                              disabled={
                                deletingImage === image.split("/").pop()
                              }
                              style={{
                                position: "absolute",
                                top: "5px",
                                right: "5px",
                                backgroundColor: "rgba(255, 0, 0, 0.8)",
                                color: "white",
                                border: "none",
                                borderRadius: "50%",
                                width: "30px",
                                height: "30px",
                                cursor: "pointer",
                              }}
                            >
                              {deletingImage === image.split("/").pop() ? (
                                <FaSpinner className="spinner" size={14} />
                              ) : (
                                <i className="fa-solid fa-trash-can"></i>
                              )}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="row">
                      <div className="col-md-12">
                        <label
                          className="btn theme-btn-1 btn-effect-1"
                          style={{ cursor: "pointer" }}
                        >
                          {isUploadingImages ? (
                            <>
                              <FaSpinner className="spinner me-2" />
                              Uploading...
                            </>
                          ) : (
                            <>
                              <i className="fas fa-plus me-2"></i>
                              Add Images
                            </>
                          )}
                          <input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={handleAddImages}
                            disabled={isUploadingImages}
                            style={{ display: "none" }}
                          />
                        </label>
                      </div>
                    </div>

                    <div className="btn-wrapper text-center mt-4">
                      <button
                        type="button"
                        className="btn theme-btn-2 btn-effect-2 text-uppercase me-3"
                        onClick={() => router.push("/dashboard")}
                        disabled={isSaving}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="btn theme-btn-1 btn-effect-1 text-uppercase"
                        disabled={isSaving}
                      >
                        {isSaving ? (
                          <>
                            <FaSpinner className="spinner me-2" />
                            Saving...
                          </>
                        ) : (
                          "Save Changes"
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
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
      `}</style>
    </ProtectedRoute>
  );
}

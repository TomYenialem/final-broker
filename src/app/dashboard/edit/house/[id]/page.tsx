"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import { authApiClient } from "@/lib/authApiClient";
import toast from "react-hot-toast";
import { FaSpinner } from "react-icons/fa";

const STANDARD_FEATURES = [
  "Air Conditioning",
  "Swimming Pool",
  "Garden",
  "Parking",
  "Security",
  "Furnished",
  "Balcony",
  "Terrace",
  "Fireplace",
  "Gym",
  "Laundry Room",
  "Storage",
];

export default function EditHouseListingPage() {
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

  // House details
  const [houseType, setHouseType] = useState("");
  const [plotSize, setPlotSize] = useState("");
  const [livingArea, setLivingArea] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [bathrooms, setBathrooms] = useState("");
  const [constructionQuality, setConstructionQuality] = useState("");
  const [waterSource, setWaterSource] = useState("");
  const [hasWaterTank, setHasWaterTank] = useState(false);
  const [hasGenerator, setHasGenerator] = useState(false);
  const [hasInverter, setHasInverter] = useState(false);
  const [securityFeatures, setSecurityFeatures] = useState<string[]>([]);
  const [interiorFeatures, setInteriorFeatures] = useState<string[]>([]);
  const [exteriorFeatures, setExteriorFeatures] = useState<string[]>([]);
  const [distanceToCityCenter, setDistanceToCityCenter] = useState("");
  const [distanceToSchools, setDistanceToSchools] = useState("");
  const [distanceToHospitals, setDistanceToHospitals] = useState("");
  const [distanceToSupermarkets, setDistanceToSupermarkets] = useState("");
  const [additionalInformation, setAdditionalInformation] = useState("");

  const backendBaseUrl = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"
  ).replace("/api", "");

  useEffect(() => {
    fetchListing();
  }, [id]);

  const fetchListing = async () => {
    try {
      const response = await authApiClient.get(`/house-listings/${id}`);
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

      // Set house details
      const houseDetails = listing.houseDetails;
      if (houseDetails) {
        setHouseType(houseDetails.houseType || "");
        setPlotSize(houseDetails.plotSize?.toString() || "");
        setLivingArea(houseDetails.livingArea?.toString() || "");
        setBedrooms(houseDetails.bedrooms?.toString() || "");
        setBathrooms(houseDetails.bathrooms?.toString() || "");
        setConstructionQuality(houseDetails.constructionQuality || "");
        setWaterSource(houseDetails.waterSource || "");
        setHasWaterTank(houseDetails.hasWaterTank || false);
        setHasGenerator(houseDetails.hasGenerator || false);
        setHasInverter(houseDetails.hasInverter || false);
        setSecurityFeatures(houseDetails.securityFeatures || []);
        setInteriorFeatures(houseDetails.interiorFeatures || []);
        setExteriorFeatures(houseDetails.exteriorFeatures || []);
        setDistanceToCityCenter(
          houseDetails.distanceToCityCenter?.toString() || ""
        );
        setDistanceToSchools(houseDetails.distanceToSchools?.toString() || "");
        setDistanceToHospitals(
          houseDetails.distanceToHospitals?.toString() || ""
        );
        setDistanceToSupermarkets(
          houseDetails.distanceToSupermarkets?.toString() || ""
        );
        setAdditionalInformation(houseDetails.additionalInformation || "");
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
      await authApiClient.patch(`/house-listings/${id}`, {
        title,
        description,
        price: parseFloat(price),
        currency,
        status,
        province,
        municipality,
        neighborhood,
        houseDetails: {
          houseType,
          plotSize: plotSize ? parseFloat(plotSize) : undefined,
          livingArea: livingArea ? parseFloat(livingArea) : undefined,
          bedrooms: bedrooms ? parseInt(bedrooms) : undefined,
          bathrooms: bathrooms ? parseInt(bathrooms) : undefined,
          constructionQuality,
          waterSource,
          hasWaterTank,
          hasGenerator,
          hasInverter,
          securityFeatures,
          interiorFeatures,
          exteriorFeatures,
          distanceToCityCenter: distanceToCityCenter
            ? parseFloat(distanceToCityCenter)
            : undefined,
          distanceToSchools: distanceToSchools
            ? parseFloat(distanceToSchools)
            : undefined,
          distanceToHospitals: distanceToHospitals
            ? parseFloat(distanceToHospitals)
            : undefined,
          distanceToSupermarkets: distanceToSupermarkets
            ? parseFloat(distanceToSupermarkets)
            : undefined,
          additionalInformation,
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

      await authApiClient.patch(`/house-listings/${id}/media/add`, formData, {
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
      await authApiClient.delete(`/house-listings/${id}/media/${filename}`);
      setImages(images.filter((img) => !img.includes(filename)));
      toast.success("Image deleted successfully!");
    } catch (error: any) {
      console.error("Error deleting image:", error);
      toast.error(error?.response?.data?.message || "Failed to delete image");
    } finally {
      setDeletingImage(null);
    }
  };

  const toggleFeature = (
    feature: string,
    type: "security" | "interior" | "exterior"
  ) => {
    if (type === "security") {
      setSecurityFeatures((prev) =>
        prev.includes(feature)
          ? prev.filter((f) => f !== feature)
          : [...prev, feature]
      );
    } else if (type === "interior") {
      setInteriorFeatures((prev) =>
        prev.includes(feature)
          ? prev.filter((f) => f !== feature)
          : [...prev, feature]
      );
    } else if (type === "exterior") {
      setExteriorFeatures((prev) =>
        prev.includes(feature)
          ? prev.filter((f) => f !== feature)
          : [...prev, feature]
      );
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
                  <h1 className="page-title">Edit House Listing</h1>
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
                      <li>Edit House Listing</li>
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
                      <i className="fas fa-home me-2"></i>
                      Edit House Listing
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
                      <h6>House Details</h6>
                      <div className="row">
                        <div className="col-md-6">
                          <div className="input-item">
                            <select
                              className="nice-select"
                              value={houseType}
                              onChange={(e) => setHouseType(e.target.value)}
                            >
                              <option value="">House Type</option>
                              <option value="APARTMENT">Apartment</option>
                              <option value="HOUSE">House</option>
                              <option value="VILLA">Villa</option>
                              <option value="TOWNHOUSE">Townhouse</option>
                              <option value="PENTHOUSE">Penthouse</option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Plot Size (m²)"
                              value={plotSize}
                              onChange={(e) => setPlotSize(e.target.value)}
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Living Area (m²)"
                              value={livingArea}
                              onChange={(e) => setLivingArea(e.target.value)}
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Bedrooms"
                              value={bedrooms}
                              onChange={(e) => setBedrooms(e.target.value)}
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Bathrooms"
                              value={bathrooms}
                              onChange={(e) => setBathrooms(e.target.value)}
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-item">
                            <select
                              className="nice-select"
                              value={constructionQuality}
                              onChange={(e) =>
                                setConstructionQuality(e.target.value)
                              }
                            >
                              <option value="">Construction Quality</option>
                              <option value="LUXURY">Luxury</option>
                              <option value="HIGH">High</option>
                              <option value="MEDIUM">Medium</option>
                              <option value="BASIC">Basic</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Utilities & Features</h6>
                      <div className="row">
                        <div className="col-md-6">
                          <div className="input-item">
                            <select
                              className="nice-select"
                              value={waterSource}
                              onChange={(e) => setWaterSource(e.target.value)}
                            >
                              <option value="">Water Source</option>
                              <option value="PUBLIC">Public</option>
                              <option value="BOREHOLE">Borehole</option>
                              <option value="WELL">Well</option>
                              <option value="TANK">Tank</option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="row">
                            <div className="col-md-4">
                              <label className="checkbox-item">
                                Water Tank
                                <input
                                  type="checkbox"
                                  checked={hasWaterTank}
                                  onChange={(e) =>
                                    setHasWaterTank(e.target.checked)
                                  }
                                />
                                <span className="checkmark"></span>
                              </label>
                            </div>
                            <div className="col-md-4">
                              <label className="checkbox-item">
                                Generator
                                <input
                                  type="checkbox"
                                  checked={hasGenerator}
                                  onChange={(e) =>
                                    setHasGenerator(e.target.checked)
                                  }
                                />
                                <span className="checkmark"></span>
                              </label>
                            </div>
                            <div className="col-md-4">
                              <label className="checkbox-item">
                                Inverter
                                <input
                                  type="checkbox"
                                  checked={hasInverter}
                                  onChange={(e) =>
                                    setHasInverter(e.target.checked)
                                  }
                                />
                                <span className="checkmark"></span>
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Property Images</h6>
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

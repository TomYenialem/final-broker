"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import { authApiClient } from "@/lib/authApiClient";
import toast from "react-hot-toast";
import { FaSpinner } from "react-icons/fa";

export default function EditMachineListingPage() {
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
  const [images, setImages] = useState<string[]>([]);

  // Machine details
  const [machineType, setMachineType] = useState("");
  const [modelNumber, setModelNumber] = useState("");
  const [condition, setCondition] = useState("");
  const [manufactureYear, setManufactureYear] = useState("");
  const [hoursOfUse, setHoursOfUse] = useState("");
  const [workingCapacity, setWorkingCapacity] = useState("");
  const [specifications, setSpecifications] = useState("");
  const [serviceHistory, setServiceHistory] = useState(false);
  const [reasonForSale, setReasonForSale] = useState("");
  const [sparePartsAvailability, setSparePartsAvailability] = useState("");
  const [currentLocation, setCurrentLocation] = useState("");
  const [additionalInformation, setAdditionalInformation] = useState("");

  const backendBaseUrl = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"
  ).replace("/api", "");

  useEffect(() => {
    fetchListing();
  }, [id]);

  const fetchListing = async () => {
    try {
      const response = await authApiClient.get(`/machine-listings/${id}`);
      const listing = response.data;

      // Set basic fields
      setTitle(listing.title || "");
      setDescription(listing.description || "");
      setPrice(listing.price?.toString() || "");
      setCurrency(listing.currency || "AOA");
      setStatus(listing.status || "ACTIVE");
      setProvince(listing.province || "");
      setMunicipality(listing.municipality || "");
      setImages(listing.images || []);

      // Set machine details
      const machineDetails = listing.machineDetails;
      if (machineDetails) {
        setMachineType(machineDetails.machineType || "");
        setModelNumber(machineDetails.modelNumber || "");
        setCondition(machineDetails.condition || "");
        setManufactureYear(machineDetails.manufactureYear?.toString() || "");
        setHoursOfUse(machineDetails.hoursOfUse?.toString() || "");
        setWorkingCapacity(machineDetails.workingCapacity || "");
        setSpecifications(machineDetails.specifications || "");
        setServiceHistory(machineDetails.serviceHistory || false);
        setReasonForSale(machineDetails.reasonForSale || "");
        setSparePartsAvailability(machineDetails.sparePartsAvailability || "");
        setCurrentLocation(machineDetails.currentLocation || "");
        setAdditionalInformation(machineDetails.additionalInformation || "");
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
      await authApiClient.patch(`/machine-listings/${id}`, {
        title,
        description,
        price: parseFloat(price),
        currency,
        status,
        province,
        municipality,
        machineDetails: {
          machineType,
          modelNumber: modelNumber || undefined,
          condition,
          manufactureYear: manufactureYear
            ? parseInt(manufactureYear)
            : undefined,
          hoursOfUse: hoursOfUse ? parseFloat(hoursOfUse) : undefined,
          workingCapacity: workingCapacity || undefined,
          specifications: specifications || undefined,
          serviceHistory,
          reasonForSale: reasonForSale || undefined,
          sparePartsAvailability: sparePartsAvailability || undefined,
          currentLocation: currentLocation || undefined,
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

      await authApiClient.patch(`/machine-listings/${id}/media/add`, formData, {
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
      await authApiClient.delete(`/machine-listings/${id}/media/${filename}`);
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
                  <h1 className="page-title">Edit Machine Listing</h1>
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
                      <li>Edit Machine Listing</li>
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
                      <i className="fas fa-cogs me-2"></i>
                      Edit Machine Listing
                    </h4>
                    <div className="row">
                      <div className="col-md-12">
                        <div className="input-item input-item-textarea ltn__custom-icon">
                          <input
                            type="text"
                            name="title"
                            placeholder="Title *"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                          />
                        </div>
                      </div>
                      <div className="col-md-12">
                        <div className="input-item input-item-textarea ltn__custom-icon">
                          <textarea
                            name="description"
                            placeholder="Description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={4}
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="input-item input-item-textarea ltn__custom-icon">
                          <input
                            type="text"
                            name="price"
                            placeholder="Price *"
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
                          </select>
                        </div>
                      </div>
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
                            name="province"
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
                            name="municipality"
                            placeholder="Municipality"
                            value={municipality}
                            onChange={(e) => setMunicipality(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <h4 className="title-2 mt-4">Machine Details</h4>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="input-item">
                          <select
                            className="nice-select"
                            value={machineType}
                            onChange={(e) => setMachineType(e.target.value)}
                          >
                            <option value="">Machine Type</option>
                            <option value="CONSTRUCTION">Construction</option>
                            <option value="AGRICULTURAL">Agricultural</option>
                            <option value="INDUSTRIAL">Industrial</option>
                            <option value="MINING">Mining</option>
                            <option value="TRANSPORT">Transport</option>
                            <option value="GENERATOR">Generator</option>
                            <option value="OTHER">Other</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="input-item input-item-textarea ltn__custom-icon">
                          <input
                            type="text"
                            placeholder="Model Number"
                            value={modelNumber}
                            onChange={(e) => setModelNumber(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="input-item input-item-textarea ltn__custom-icon">
                          <input
                            type="text"
                            placeholder="Year of Manufacture"
                            value={manufactureYear}
                            onChange={(e) => setManufactureYear(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="input-item">
                          <select
                            className="nice-select"
                            value={condition}
                            onChange={(e) => setCondition(e.target.value)}
                          >
                            <option value="">Condition</option>
                            <option value="EXCELLENT">Excellent</option>
                            <option value="GOOD">Good</option>
                            <option value="FAIR">Fair</option>
                            <option value="POOR">Poor</option>
                            <option value="NON_FUNCTIONAL">
                              Non-Functional
                            </option>
                          </select>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="input-item input-item-textarea ltn__custom-icon">
                          <input
                            type="text"
                            placeholder="Hours of Use"
                            value={hoursOfUse}
                            onChange={(e) => setHoursOfUse(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="input-item input-item-textarea ltn__custom-icon">
                          <input
                            type="text"
                            placeholder="Working Capacity"
                            value={workingCapacity}
                            onChange={(e) => setWorkingCapacity(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="col-md-12">
                        <div className="input-item input-item-textarea ltn__custom-icon">
                          <textarea
                            placeholder="Specifications"
                            value={specifications}
                            onChange={(e) => setSpecifications(e.target.value)}
                            rows={3}
                          />
                        </div>
                      </div>
                    </div>

                    <h4 className="title-2 mt-4">Additional Information</h4>
                    <div className="row">
                      <div className="col-md-6">
                        <label className="checkbox-item">
                          Service History Available
                          <input
                            type="checkbox"
                            checked={serviceHistory}
                            onChange={(e) =>
                              setServiceHistory(e.target.checked)
                            }
                          />
                          <span className="checkmark"></span>
                        </label>
                      </div>
                      <div className="col-md-6">
                        <div className="input-item">
                          <select
                            className="nice-select"
                            value={sparePartsAvailability}
                            onChange={(e) =>
                              setSparePartsAvailability(e.target.value)
                            }
                          >
                            <option value="">Spare Parts Availability</option>
                            <option value="EASILY_AVAILABLE">
                              Easily Available
                            </option>
                            <option value="AVAILABLE_WITH_DELAY">
                              Available with Delay
                            </option>
                            <option value="LIMITED_AVAILABILITY">
                              Limited Availability
                            </option>
                            <option value="NOT_AVAILABLE">Not Available</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-md-12">
                        <div className="input-item input-item-textarea ltn__custom-icon">
                          <input
                            type="text"
                            placeholder="Current Location"
                            value={currentLocation}
                            onChange={(e) => setCurrentLocation(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="col-md-12">
                        <div className="input-item input-item-textarea ltn__custom-icon">
                          <textarea
                            placeholder="Reason for Sale"
                            value={reasonForSale}
                            onChange={(e) => setReasonForSale(e.target.value)}
                            rows={2}
                          />
                        </div>
                      </div>
                    </div>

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

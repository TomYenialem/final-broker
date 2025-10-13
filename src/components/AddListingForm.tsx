// components/AddListingPage.tsx
"use client";

import { useState } from "react";
import Head from "next/head";
import { useRouter } from "next/navigation";
import { ListingCategory } from "../types/listings/common";
import { useListingsStore } from "@/store/listingsStore";

export default function AddListingPage() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState("liton_tab_3_1");
  const [selectedCategory, setSelectedCategory] = useState<ListingCategory>(
    ListingCategory.CAR
  );

  // field-level errors
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // Zustand store for commonFormData
  const commonFormData = useListingsStore((state) => state.commonFormData);
  const setCommonFormData = useListingsStore(
    (state) => state.setCommonFormData
  );

  const handleInputChange = (field: string, value: any) => {
    setCommonFormData({ [field]: value });

    // clear error for that field when user starts typing
    setFieldErrors((prev) => {
      const copy = { ...prev };
      delete copy[field];
      return copy;
    });
  };

  // ---------------- VALIDATION ----------------
  const validateStep = (step: string) => {
    const errors: Record<string, string> = {};

    if (step === "liton_tab_3_1") {
      if (!commonFormData.title.trim()) errors.title = "Title is required.";
      if (!commonFormData.description.trim())
        errors.description = "Description is required.";
      if (!commonFormData.price || isNaN(Number(commonFormData.price)))
        errors.price = "Price is required and must be a number.";
    }

    if (step === "liton_tab_3_2") {
      if (commonFormData.images.length === 0)
        errors.images = "Please upload at least one image.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // ---------------- IMAGE UPLOAD ----------------
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const files = Array.from(e.target.files);

    if (commonFormData.images.length + files.length > 5) {
      alert("You can upload up to 5 images only.");
      return;
    }

    const newImages = files.map((file) => URL.createObjectURL(file));

    setCommonFormData({
      images: [...commonFormData.images, ...newImages],
      imageFiles: [...commonFormData.imageFiles, ...files],
    });

    setFieldErrors((prev) => {
      const copy = { ...prev };
      delete copy.images;
      return copy;
    });

    e.target.value = "";
  };

  const handleRemoveImage = (index: number) => {
    setCommonFormData({
      images: commonFormData.images.filter((_, i) => i !== index),
      imageFiles: commonFormData.imageFiles.filter((_, i) => i !== index),
    });
  };

  // ---------------- SUBMIT ----------------
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // final validation before submit
    if (!validateStep("liton_tab_3_3")) return;

    switch (selectedCategory) {
      case "CAR":
        router.push("/AddListing/car");
        break;
      case "LAND":
        router.push("/AddListing/land");
        break;
      case "HOUSE":
        router.push("/AddListing/house");
        break;
      case "MACHINE":
        router.push("/AddListing/machine");
        break;
    }
  };

  // ---------------- RENDER ----------------
  return (
    <>
      <Head>
        <title>Quarter - Real Estate HTML Template</title>
        <meta name="robots" content="noindex, follow" />
        <meta name="description" content="" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no"
        />
        <link rel="shortcut icon" href="img/favicon.png" type="image/x-icon" />
        <link rel="stylesheet" href="css/font-icons.css" />
        <link rel="stylesheet" href="css/plugins.css" />
        <link rel="stylesheet" href="css/style.css" />
        <link rel="stylesheet" href="css/responsive.css" />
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
                  <h1 className="page-title">Add Listing</h1>
                  <div className="ltn__breadcrumb-list">
                    <ul>
                      <li>
                        <a href="/">
                          <span className="ltn__secondary-color">
                            <i className="fas fa-home"></i>
                          </span>{" "}
                          Home
                        </a>
                      </li>
                      <li>Add Listing</li>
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
                <form onSubmit={handleSubmit}>
                  {/* NAVIGATION TABS */}
                  <div className="ltn__tab-menu ltn__tab-menu-3 ltn__tab-menu-top-right-- text-uppercase--- text-center">
                    <div className="nav">
                      <a
                        className={`nav-link ${
                          activeTab === "liton_tab_3_1" ? "active show" : ""
                        }`}
                        onClick={() => setActiveTab("liton_tab_3_1")}
                        style={{ cursor: "pointer" }}
                      >
                        1. Description
                      </a>
                      <a
                        className={`nav-link ${
                          activeTab === "liton_tab_3_2" ? "active" : ""
                        }`}
                        onClick={() => setActiveTab("liton_tab_3_2")}
                        style={{ cursor: "pointer" }}
                      >
                        2. Media
                      </a>
                      <a
                        className={`nav-link ${
                          activeTab === "liton_tab_3_3" ? "active" : ""
                        }`}
                        onClick={() => setActiveTab("liton_tab_3_3")}
                        style={{ cursor: "pointer" }}
                      >
                        3. Location
                      </a>
                    </div>
                  </div>

                  <div className="tab-content">
                    {/* ---------------- TAB 1: DESCRIPTION ---------------- */}
                    <div
                      className={`tab-pane fade ${
                        activeTab === "liton_tab_3_1" ? "show active" : ""
                      }`}
                    >
                      <div className="ltn__apartments-tab-content-inner">
                        <h6>Listing Description</h6>
                        <div className="row">
                          <div className="col-md-12">
                            <div className="input-item input-item-textarea ltn__custom-icon">
                              <input
                                type="text"
                                placeholder="*Title (mandatory)"
                                value={commonFormData.title}
                                onChange={(e) =>
                                  handleInputChange("title", e.target.value)
                                }
                              />
                              {fieldErrors.title && (
                                <small className="text-danger">
                                  {fieldErrors.title}
                                </small>
                              )}
                            </div>
                            <div className="input-item input-item-textarea ltn__custom-icon">
                              <textarea
                                placeholder="*Description (mandatory)"
                                value={commonFormData.description}
                                onChange={(e) =>
                                  handleInputChange(
                                    "description",
                                    e.target.value
                                  )
                                }
                              ></textarea>
                              {fieldErrors.description && (
                                <small className="text-danger">
                                  {fieldErrors.description}
                                </small>
                              )}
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
                                value={commonFormData.price}
                                onChange={(e) =>
                                  handleInputChange("price", e.target.value)
                                }
                              />
                              {fieldErrors.price && (
                                <small className="text-danger">
                                  {fieldErrors.price}
                                </small>
                              )}
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="input-item">
                              <select
                                value={commonFormData.currency}
                                onChange={(e) =>
                                  handleInputChange("currency", e.target.value)
                                }
                                className="nice-select"
                              >
                                <option value="AOA">AOA</option>
                                <option value="USD">USD</option>
                                <option value="EUR">EUR</option>
                              </select>
                            </div>
                          </div>
                        </div>

                        <h6>Select Category</h6>
                        <div className="row">
                          <div className="col-lg-6 col-md-6">
                            <div className="input-item">
                              <select
                                value={selectedCategory}
                                onChange={(e) =>
                                  setSelectedCategory(
                                    e.target.value as ListingCategory
                                  )
                                }
                                className="nice-select"
                              >
                                <option value="CAR">Car</option>
                                <option value="LAND">Land</option>
                                <option value="HOUSE">House</option>
                                <option value="MACHINE">Machine</option>
                              </select>
                            </div>
                          </div>
                          <div className="col-lg-6 col-md-6">
                            <div className="input-item">
                              <select
                                value={commonFormData.status}
                                onChange={(e) =>
                                  handleInputChange("status", e.target.value)
                                }
                                className="nice-select"
                              >
                                <option value="ACTIVE">Active</option>
                                <option value="INACTIVE">Inactive</option>
                                <option value="SOLD">Sold</option>
                                <option value="PENDING">Pending</option>
                              </select>
                            </div>
                          </div>
                        </div>

                        <div className="btn-wrapper text-center--- mt-0">
                          <a
                            href="#"
                            className="btn theme-btn-1 btn-effect-1 text-uppercase"
                            onClick={(e) => {
                              e.preventDefault();
                              if (validateStep("liton_tab_3_1")) {
                                setActiveTab("liton_tab_3_2");
                              }
                            }}
                          >
                            Next Step
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* ---------------- TAB 2: MEDIA ---------------- */}
                    <div
                      className={`tab-pane fade ${
                        activeTab === "liton_tab_3_2" ? "show active" : ""
                      }`}
                    >
                      <div className="ltn__product-tab-content-inner">
                        <h6>Listing Media</h6>

                        {/* Image upload */}
                        <input
                          type="file"
                          className="btn theme-btn-3 mb-10"
                          multiple
                          accept="image/*"
                          onChange={handleImageUpload}
                          disabled={commonFormData.images.length >= 5}
                        />
                        {fieldErrors.images && (
                          <small className="text-danger d-block">
                            {fieldErrors.images}
                          </small>
                        )}
                        {commonFormData.images.length >= 5 && (
                          <p className="text-danger">
                            You can upload a maximum of 5 images.
                          </p>
                        )}

                        {/* Previews */}
                        <div className="row mt-3">
                          {commonFormData.images.map((img, index) => (
                            <div
                              key={index}
                              className="col-4 mb-3 position-relative"
                            >
                              <img
                                src={img}
                                alt={`Preview ${index + 1}`}
                                style={{
                                  width: "90%",
                                  height: "170px",
                                  objectFit: "cover",
                                  borderRadius: "6px",
                                }}
                              />
                              <button
                                type="button"
                                onClick={() => handleRemoveImage(index)}
                                style={{
                                  position: "absolute",
                                  top: "5px",
                                  right: "5px",
                                  background: "rgba(0,0,0,0.6)",
                                  color: "white",
                                  border: "none",
                                  borderRadius: "50%",
                                  width: "28px",
                                  height: "28px",
                                  cursor: "pointer",
                                }}
                              >
                                ✕
                              </button>
                            </div>
                          ))}
                        </div>

                        <h6>Video Option</h6>
                        <div className="row">
                          <div className="col-md-12">
                            <div className="input-item input-item-textarea ltn__custom-icon">
                              <input
                                type="text"
                                placeholder="Video URL (YouTube, Vimeo, etc.)"
                                value={commonFormData.videoUrl}
                                onChange={(e) =>
                                  handleInputChange("videoUrl", e.target.value)
                                }
                              />
                            </div>
                          </div>
                        </div>

                        <div className="btn-wrapper text-center--- mt-0">
                          <a
                            href="#"
                            className="btn theme-btn-1 btn-effect-1 text-uppercase"
                            onClick={(e) => {
                              e.preventDefault();
                              setActiveTab("liton_tab_3_1");
                            }}
                          >
                            Prev Step
                          </a>
                          <a
                            href="#"
                            className="btn theme-btn-1 btn-effect-1 text-uppercase"
                            onClick={(e) => {
                              e.preventDefault();
                              if (validateStep("liton_tab_3_2")) {
                                setActiveTab("liton_tab_3_3");
                              }
                            }}
                          >
                            Next Step
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* ---------------- TAB 3: LOCATION ---------------- */}
                    <div
                      className={`tab-pane fade ${
                        activeTab === "liton_tab_3_3" ? "show active" : ""
                      }`}
                    >
                      <div className="ltn__product-tab-content-inner">
                        <h6>Listing Location</h6>
                        <div className="row">
                          <div className="col-md-6">
                            <div className="input-item input-item-textarea ltn__custom-icon">
                              <input
                                type="text"
                                placeholder="Province (optional)"
                                value={commonFormData.province}
                                onChange={(e) =>
                                  handleInputChange("province", e.target.value)
                                }
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="input-item input-item-textarea ltn__custom-icon">
                              <input
                                type="text"
                                placeholder="Municipality (optional)"
                                value={commonFormData.municipality}
                                onChange={(e) =>
                                  handleInputChange(
                                    "municipality",
                                    e.target.value
                                  )
                                }
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="input-item input-item-textarea ltn__custom-icon">
                              <input
                                type="text"
                                placeholder="Neighborhood (optional)"
                                value={commonFormData.neighborhood}
                                onChange={(e) =>
                                  handleInputChange(
                                    "neighborhood",
                                    e.target.value
                                  )
                                }
                              />
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 p-3 bg-light rounded">
                          <h6>Ready to Continue?</h6>
                          <p>
                            You've completed the common information. Click
                            "Continue to {selectedCategory.toLowerCase()}{" "}
                            Details" to add specific details for your{" "}
                            {selectedCategory.toLowerCase()} listing.
                          </p>
                        </div>

                        <div className="btn-wrapper text-center--- mt-0">
                          <a
                            href="#"
                            className="btn theme-btn-1 btn-effect-1 text-uppercase"
                            onClick={(e) => {
                              e.preventDefault();
                              setActiveTab("liton_tab_3_2");
                            }}
                          >
                            Prev Step
                          </a>
                          <button
                            className="btn theme-btn-1 btn-effect-1 text-uppercase"
                            type="submit"
                          >
                            Continue to {selectedCategory.toLowerCase()} Details
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
        {/* APPOINTMENT AREA END */}
      </div>
    </>
  );
}
                                }

                                className="nice-select"

                              >

                                <option value="AOA">AOA</option>

                                <option value="USD">USD</option>

                                <option value="EUR">EUR</option>

                              </select>

                            </div>

                          </div>

                        </div>



                        <h6>Select Category</h6>

                        <div className="row">

                          <div className="col-lg-6 col-md-6">

                            <div className="input-item">

                              <select

                                value={selectedCategory}

                                onChange={(e) =>

                                  setSelectedCategory(

                                    e.target.value as ListingCategory

                                  )

                                }

                                className="nice-select"

                              >

                                <option value="CAR">Car</option>

                                <option value="LAND">Land</option>

                                <option value="HOUSE">House</option>

                                <option value="MACHINE">Machine</option>

                              </select>

                            </div>

                          </div>

                          <div className="col-lg-6 col-md-6">

                            <div className="input-item">

                              <select

                                value={commonFormData.status}

                                onChange={(e) =>

                                  handleInputChange("status", e.target.value)

                                }

                                className="nice-select"

                              >

                                <option value="ACTIVE">Active</option>

                                <option value="INACTIVE">Inactive</option>

                                <option value="SOLD">Sold</option>

                                <option value="PENDING">Pending</option>

                              </select>

                            </div>

                          </div>

                        </div>



                        <div className="btn-wrapper text-center--- mt-0">

                          <a

                            href="#"

                            className="btn theme-btn-1 btn-effect-1 text-uppercase"

                            onClick={(e) => {

                              e.preventDefault();

                              if (validateStep("liton_tab_3_1")) {

                                setActiveTab("liton_tab_3_2");

                              }

                            }}

                          >

                            Next Step

                          </a>

                        </div>

                      </div>

                    </div>



                    {/* ---------------- TAB 2: MEDIA ---------------- */}

                    <div

                      className={`tab-pane fade ${

                        activeTab === "liton_tab_3_2" ? "show active" : ""

                      }`}

                    >

                      <div className="ltn__product-tab-content-inner">

                        <h6>Listing Media</h6>



                        {/* Image upload */}

                        <input

                          type="file"

                          className="btn theme-btn-3 mb-10"

                          multiple

                          accept="image/*"

                          onChange={handleImageUpload}

                          disabled={commonFormData.images.length >= 5}

                        />

                        {fieldErrors.images && (

                          <small className="text-danger d-block">

                            {fieldErrors.images}

                          </small>

                        )}

                        {commonFormData.images.length >= 5 && (

                          <p className="text-danger">

                            You can upload a maximum of 5 images.

                          </p>

                        )}



                        {/* Previews */}

                        <div className="row mt-3">

                          {commonFormData.images.map((img, index) => (

                            <div

                              key={index}

                              className="col-4 mb-3 position-relative"

                            >

                              <img

                                src={img}

                                alt={`Preview ${index + 1}`}

                                style={{

                                  width: "90%",

                                  height: "170px",

                                  objectFit: "cover",

                                  borderRadius: "6px",

                                }}

                              />

                              <button

                                type="button"

                                onClick={() => handleRemoveImage(index)}

                                style={{

                                  position: "absolute",

                                  top: "5px",

                                  right: "5px",

                                  background: "rgba(0,0,0,0.6)",

                                  color: "white",

                                  border: "none",

                                  borderRadius: "50%",

                                  width: "28px",

                                  height: "28px",

                                  cursor: "pointer",

                                }}

                              >

                                ✕

                              </button>

                            </div>

                          ))}

                        </div>



                        <h6>Video Option</h6>

                        <div className="row">

                          <div className="col-md-12">

                            <div className="input-item input-item-textarea ltn__custom-icon">

                              <input

                                type="text"

                                placeholder="Video URL (YouTube, Vimeo, etc.)"

                                value={commonFormData.videoUrl}

                                onChange={(e) =>

                                  handleInputChange("videoUrl", e.target.value)

                                }

                              />

                            </div>

                          </div>

                        </div>



                        <div className="btn-wrapper text-center--- mt-0">

                          <a

                            href="#"

                            className="btn theme-btn-1 btn-effect-1 text-uppercase"

                            onClick={(e) => {

                              e.preventDefault();

                              setActiveTab("liton_tab_3_1");

                            }}

                          >

                            Prev Step

                          </a>

                          <a

                            href="#"

                            className="btn theme-btn-1 btn-effect-1 text-uppercase"

                            onClick={(e) => {

                              e.preventDefault();

                              if (validateStep("liton_tab_3_2")) {

                                setActiveTab("liton_tab_3_3");

                              }

                            }}

                          >

                            Next Step

                          </a>

                        </div>

                      </div>

                    </div>



                    {/* ---------------- TAB 3: LOCATION ---------------- */}

                    <div

                      className={`tab-pane fade ${

                        activeTab === "liton_tab_3_3" ? "show active" : ""

                      }`}

                    >

                      <div className="ltn__product-tab-content-inner">

                        <h6>Listing Location</h6>

                        <div className="row">

                          <div className="col-md-6">

                            <div className="input-item input-item-textarea ltn__custom-icon">

                              <input

                                type="text"

                                placeholder="Province (optional)"

                                value={commonFormData.province}

                                onChange={(e) =>

                                  handleInputChange("province", e.target.value)

                                }

                              />

                            </div>

                          </div>

                          <div className="col-md-6">

                            <div className="input-item input-item-textarea ltn__custom-icon">

                              <input

                                type="text"

                                placeholder="Municipality (optional)"

                                value={commonFormData.municipality}

                                onChange={(e) =>

                                  handleInputChange(

                                    "municipality",

                                    e.target.value

                                  )

                                }

                              />

                            </div>

                          </div>

                          <div className="col-md-6">

                            <div className="input-item input-item-textarea ltn__custom-icon">

                              <input

                                type="text"

                                placeholder="Neighborhood (optional)"

                                value={commonFormData.neighborhood}

                                onChange={(e) =>

                                  handleInputChange(

                                    "neighborhood",

                                    e.target.value

                                  )

                                }

                              />

                            </div>

                          </div>

                        </div>



                        <div className="mt-4 p-3 bg-light rounded">

                          <h6>Ready to Continue?</h6>

                          <p>

                            You've completed the common information. Click

                            "Continue to {selectedCategory.toLowerCase()}{" "}

                            Details" to add specific details for your{" "}

                            {selectedCategory.toLowerCase()} listing.

                          </p>

                        </div>



                        <div className="btn-wrapper text-center--- mt-0">

                          <a

                            href="#"

                            className="btn theme-btn-1 btn-effect-1 text-uppercase"

                            onClick={(e) => {

                              e.preventDefault();

                              setActiveTab("liton_tab_3_2");

                            }}

                          >

                            Prev Step

                          </a>

                          <button

                            className="btn theme-btn-1 btn-effect-1 text-uppercase"

                            type="submit"

                          >

                            Continue to {selectedCategory.toLowerCase()} Details

                          </button>

                        </div>

                      </div>

                    </div>

                  </div>

                </form>

              </div>

            </div>

          </div>

        </div>

        {/* APPOINTMENT AREA END */}

      </div>

    </>

  );

}


                                }

                                className="nice-select"

                              >

                                <option value="AOA">AOA</option>

                                <option value="USD">USD</option>

                                <option value="EUR">EUR</option>

                              </select>

                            </div>

                          </div>

                        </div>



                        <h6>Select Category</h6>

                        <div className="row">

                          <div className="col-lg-6 col-md-6">

                            <div className="input-item">

                              <select

                                value={selectedCategory}

                                onChange={(e) =>

                                  setSelectedCategory(

                                    e.target.value as ListingCategory

                                  )

                                }

                                className="nice-select"

                              >

                                <option value="CAR">Car</option>

                                <option value="LAND">Land</option>

                                <option value="HOUSE">House</option>

                                <option value="MACHINE">Machine</option>

                              </select>

                            </div>

                          </div>

                          <div className="col-lg-6 col-md-6">

                            <div className="input-item">

                              <select

                                value={commonFormData.status}

                                onChange={(e) =>

                                  handleInputChange("status", e.target.value)

                                }

                                className="nice-select"

                              >

                                <option value="ACTIVE">Active</option>

                                <option value="INACTIVE">Inactive</option>

                                <option value="SOLD">Sold</option>

                                <option value="PENDING">Pending</option>

                              </select>

                            </div>

                          </div>

                        </div>



                        <div className="btn-wrapper text-center--- mt-0">

                          <a

                            href="#"

                            className="btn theme-btn-1 btn-effect-1 text-uppercase"

                            onClick={(e) => {

                              e.preventDefault();

                              if (validateStep("liton_tab_3_1")) {

                                setActiveTab("liton_tab_3_2");

                              }

                            }}

                          >

                            Next Step

                          </a>

                        </div>

                      </div>

                    </div>



                    {/* ---------------- TAB 2: MEDIA ---------------- */}

                    <div

                      className={`tab-pane fade ${

                        activeTab === "liton_tab_3_2" ? "show active" : ""

                      }`}

                    >

                      <div className="ltn__product-tab-content-inner">

                        <h6>Listing Media</h6>



                        {/* Image upload */}

                        <input

                          type="file"

                          className="btn theme-btn-3 mb-10"

                          multiple

                          accept="image/*"

                          onChange={handleImageUpload}

                          disabled={commonFormData.images.length >= 5}

                        />

                        {fieldErrors.images && (

                          <small className="text-danger d-block">

                            {fieldErrors.images}

                          </small>

                        )}

                        {commonFormData.images.length >= 5 && (

                          <p className="text-danger">

                            You can upload a maximum of 5 images.

                          </p>

                        )}



                        {/* Previews */}

                        <div className="row mt-3">

                          {commonFormData.images.map((img, index) => (

                            <div

                              key={index}

                              className="col-4 mb-3 position-relative"

                            >

                              <img

                                src={img}

                                alt={`Preview ${index + 1}`}

                                style={{

                                  width: "90%",

                                  height: "170px",

                                  objectFit: "cover",

                                  borderRadius: "6px",

                                }}

                              />

                              <button

                                type="button"

                                onClick={() => handleRemoveImage(index)}

                                style={{

                                  position: "absolute",

                                  top: "5px",

                                  right: "5px",

                                  background: "rgba(0,0,0,0.6)",

                                  color: "white",

                                  border: "none",

                                  borderRadius: "50%",

                                  width: "28px",

                                  height: "28px",

                                  cursor: "pointer",

                                }}

                              >

                                ✕

                              </button>

                            </div>

                          ))}

                        </div>



                        <h6>Video Option</h6>

                        <div className="row">

                          <div className="col-md-12">

                            <div className="input-item input-item-textarea ltn__custom-icon">

                              <input

                                type="text"

                                placeholder="Video URL (YouTube, Vimeo, etc.)"

                                value={commonFormData.videoUrl}

                                onChange={(e) =>

                                  handleInputChange("videoUrl", e.target.value)

                                }

                              />

                            </div>

                          </div>

                        </div>



                        <div className="btn-wrapper text-center--- mt-0">

                          <a

                            href="#"

                            className="btn theme-btn-1 btn-effect-1 text-uppercase"

                            onClick={(e) => {

                              e.preventDefault();

                              setActiveTab("liton_tab_3_1");

                            }}

                          >

                            Prev Step

                          </a>

                          <a

                            href="#"

                            className="btn theme-btn-1 btn-effect-1 text-uppercase"

                            onClick={(e) => {

                              e.preventDefault();

                              if (validateStep("liton_tab_3_2")) {

                                setActiveTab("liton_tab_3_3");

                              }

                            }}

                          >

                            Next Step

                          </a>

                        </div>

                      </div>

                    </div>



                    {/* ---------------- TAB 3: LOCATION ---------------- */}

                    <div

                      className={`tab-pane fade ${

                        activeTab === "liton_tab_3_3" ? "show active" : ""

                      }`}

                    >

                      <div className="ltn__product-tab-content-inner">

                        <h6>Listing Location</h6>

                        <div className="row">

                          <div className="col-md-6">

                            <div className="input-item input-item-textarea ltn__custom-icon">

                              <input

                                type="text"

                                placeholder="Province (optional)"

                                value={commonFormData.province}

                                onChange={(e) =>

                                  handleInputChange("province", e.target.value)

                                }

                              />

                            </div>

                          </div>

                          <div className="col-md-6">

                            <div className="input-item input-item-textarea ltn__custom-icon">

                              <input

                                type="text"

                                placeholder="Municipality (optional)"

                                value={commonFormData.municipality}

                                onChange={(e) =>

                                  handleInputChange(

                                    "municipality",

                                    e.target.value

                                  )

                                }

                              />

                            </div>

                          </div>

                          <div className="col-md-6">

                            <div className="input-item input-item-textarea ltn__custom-icon">

                              <input

                                type="text"

                                placeholder="Neighborhood (optional)"

                                value={commonFormData.neighborhood}

                                onChange={(e) =>

                                  handleInputChange(

                                    "neighborhood",

                                    e.target.value

                                  )

                                }

                              />

                            </div>

                          </div>

                        </div>



                        <div className="mt-4 p-3 bg-light rounded">

                          <h6>Ready to Continue?</h6>

                          <p>

                            You've completed the common information. Click

                            "Continue to {selectedCategory.toLowerCase()}{" "}

                            Details" to add specific details for your{" "}

                            {selectedCategory.toLowerCase()} listing.

                          </p>

                        </div>



                        <div className="btn-wrapper text-center--- mt-0">

                          <a

                            href="#"

                            className="btn theme-btn-1 btn-effect-1 text-uppercase"

                            onClick={(e) => {

                              e.preventDefault();

                              setActiveTab("liton_tab_3_2");

                            }}

                          >

                            Prev Step

                          </a>

                          <button

                            className="btn theme-btn-1 btn-effect-1 text-uppercase"

                            type="submit"

                          >

                            Continue to {selectedCategory.toLowerCase()} Details

                          </button>

                        </div>

                      </div>

                    </div>

                  </div>

                </form>

              </div>

            </div>

          </div>

        </div>

        {/* APPOINTMENT AREA END */}

      </div>

    </>

  );

}


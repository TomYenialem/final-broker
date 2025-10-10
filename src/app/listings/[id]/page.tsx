"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useListing } from "@/hooks/useListing";
import { FaSpinner } from "react-icons/fa";

export default function ListingDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState("description");

  const { data: listing, isLoading, error } = useListing(id);

  useEffect(() => {
    // Load external scripts after component mounts
    const loadScript = (src: string) => {
      return new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = src;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    };

    // Load jQuery and other dependencies
    const loadScripts = async () => {
      try {
        await loadScript("/js/plugins.js");
        await loadScript("/js/main.js");
      } catch (error) {
        console.error("Error loading scripts:", error);
      }
    };

    loadScripts();
  }, []);

  const backendBaseUrl = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"
  ).replace("/api", "");

  const getImageUrl = (imageUrl: string) => {
    if (imageUrl.startsWith("http")) {
      return imageUrl;
    }
    return `${backendBaseUrl}${imageUrl}`;
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "CAR":
        return "fas fa-car";
      case "HOUSE":
        return "fas fa-home";
      case "LAND":
        return "fas fa-tree";
      case "MACHINE":
        return "fas fa-cogs";
      default:
        return "fas fa-home";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return "For Sale";
      case "SOLD":
        return "Sold";
      case "PENDING":
        return "Pending";
      case "EXPIRED":
        return "Expired";
      default:
        return "Available";
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return "sale-badg";
      case "SOLD":
        return "sold-badg";
      case "PENDING":
        return "pending-badg";
      case "EXPIRED":
        return "expired-badg";
      default:
        return "sale-badg";
    }
  };

  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency === "AOA" ? "USD" : currency,
    }).format(price);
  };

  const getListingDetails = () => {
    if (!listing) return [];

    const details = [];

    if (listing.category === "CAR" && listing.carDetails) {
      details.push(
        { label: "Make", value: listing.carDetails.make },
        { label: "Model", value: listing.carDetails.model },
        { label: "Trim Level", value: listing.carDetails.trimLevel },
        { label: "Year", value: listing.carDetails.manufactureYear },
        {
          label: "Registration Year",
          value: listing.carDetails.registrationYear,
        },
        { label: "Mileage", value: `${listing.carDetails.mileage || 0} km` },
        { label: "Fuel Type", value: listing.carDetails.fuelType },
        { label: "Transmission", value: listing.carDetails.transmission },
        { label: "Condition", value: listing.carDetails.condition },
        { label: "Color", value: listing.carDetails.color },
        { label: "Interior Type", value: listing.carDetails.interiorType },
        { label: "Vehicle Origin", value: listing.carDetails.vehicleOrigin },
        { label: "Customs Status", value: listing.carDetails.customsStatus },
        {
          label: "Service History",
          value: listing.carDetails.serviceHistory ? "Yes" : "No",
        },
        {
          label: "Reason for Selling",
          value: listing.carDetails.reasonForSelling,
        }
      );
    } else if (listing.category === "HOUSE" && listing.houseDetails) {
      details.push(
        { label: "House Type", value: listing.houseDetails.houseType },
        {
          label: "Plot Size",
          value: `${listing.houseDetails.plotSize || 0} m²`,
        },
        {
          label: "Living Area",
          value: `${listing.houseDetails.livingArea || 0} m²`,
        },
        { label: "Bedrooms", value: listing.houseDetails.bedrooms },
        { label: "Bathrooms", value: listing.houseDetails.bathrooms },
        {
          label: "Construction Quality",
          value: listing.houseDetails.constructionQuality,
        },
        { label: "Water Source", value: listing.houseDetails.waterSource },
        {
          label: "Has Water Tank",
          value: listing.houseDetails.hasWaterTank ? "Yes" : "No",
        },
        {
          label: "Has Generator",
          value: listing.houseDetails.hasGenerator ? "Yes" : "No",
        },
        {
          label: "Has Inverter",
          value: listing.houseDetails.hasInverter ? "Yes" : "No",
        }
      );
    } else if (listing.category === "LAND" && listing.landDetails) {
      details.push(
        {
          label: "Total Area",
          value: `${listing.landDetails.totalArea || 0} ${
            listing.landDetails.areaUnit || "m²"
          }`,
        },
        { label: "Topography", value: listing.landDetails.topography },
        { label: "Land Purpose", value: listing.landDetails.landPurpose },
        {
          label: "Water Access",
          value: listing.landDetails.hasWaterAccess ? "Yes" : "No",
        },
        {
          label: "Electricity Access",
          value: listing.landDetails.hasElectricityAccess ? "Yes" : "No",
        },
        {
          label: "Road Access",
          value: listing.landDetails.hasRoadAccess ? "Yes" : "No",
        },
        { label: "Soil Type", value: listing.landDetails.soilType },
        { label: "Vegetation", value: listing.landDetails.vegetation }
      );
    } else if (listing.category === "MACHINE" && listing.machineDetails) {
      details.push(
        { label: "Machine Type", value: listing.machineDetails.machineType },
        { label: "Model Number", value: listing.machineDetails.modelNumber },
        { label: "Condition", value: listing.machineDetails.condition },
        {
          label: "Year of Manufacture",
          value: listing.machineDetails.manufactureYear,
        },
        { label: "Hours of Use", value: listing.machineDetails.hoursOfUse },
        {
          label: "Working Capacity",
          value: listing.machineDetails.workingCapacity,
        },
        {
          label: "Specifications",
          value: listing.machineDetails.specifications,
        },
        {
          label: "Service History",
          value: listing.machineDetails.serviceHistory ? "Yes" : "No",
        },
        {
          label: "Reason for Sale",
          value: listing.machineDetails.reasonForSale,
        },
        {
          label: "Spare Parts Availability",
          value: listing.machineDetails.sparePartsAvailability,
        },
        {
          label: "Current Location",
          value: listing.machineDetails.currentLocation,
        }
      );
    }

    return details;
  };

  if (isLoading) {
    return (
      <div className="body-wrapper">
        <div className="container py-5 text-center">
          <FaSpinner className="spinner" size={40} />
          <p className="mt-3">Loading listing details...</p>
        </div>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="body-wrapper">
        <div className="container py-5 text-center">
          <h2>Listing Not Found</h2>
          <p className="text-danger">
            {error?.message || "The listing you're looking for doesn't exist."}
          </p>
          <Link href="/" className="btn theme-btn-1 btn-effect-1">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const details = getListingDetails();
  const images = listing.images || [];

  return (
    <div className="body-wrapper">
      {/* BREADCRUMB AREA START */}
      <div
        className="ltn__breadcrumb-area text-left bg-overlay-white-30 bg-image"
        data-bs-bg="/img/bg/14.jpg"
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="ltn__breadcrumb-inner">
                <h1 className="page-title">{listing.title}</h1>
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
                      <Link href="/">Listings</Link>
                    </li>
                    <li>{listing.title}</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* BREADCRUMB AREA END */}

      {/* PRODUCT DETAILS AREA START */}
      <div className="ltn__product-details-area mb-100">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <div className="ltn__product-details-inner">
                <div className="row">
                  <div className="col-md-6">
                    {/* Main Image Gallery */}
                    <div className="ltn__product-details-gallery">
                      <div className="ltn__product-details-large-img">
                        <div className="single-large-img">
                          <Image
                            src={getImageUrl(
                              images[currentImageIndex] ||
                                "/img/product-3/1.jpg"
                            )}
                            alt={listing.title}
                            width={500}
                            height={400}
                            style={{
                              objectFit: "cover",
                              width: "100%",
                              height: "400px",
                            }}
                          />
                        </div>
                      </div>

                      {/* Thumbnail Images */}
                      {images.length > 1 && (
                        <div className="ltn__product-details-small-img">
                          <div className="row">
                            {images
                              .slice(0, 4)
                              .map((image: string, index: number) => (
                                <div key={index} className="col-3">
                                  <div
                                    className="single-small-img"
                                    onClick={() => setCurrentImageIndex(index)}
                                    style={{ cursor: "pointer" }}
                                  >
                                    <Image
                                      src={getImageUrl(image)}
                                      alt={`${listing.title} ${index + 1}`}
                                      width={100}
                                      height={80}
                                      style={{
                                        objectFit: "cover",
                                        width: "100%",
                                        height: "80px",
                                        border:
                                          currentImageIndex === index
                                            ? "2px solid #007bff"
                                            : "1px solid #ddd",
                                      }}
                                    />
                                  </div>
                                </div>
                              ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="ltn__product-details-info">
                      <div className="product-badge">
                        <ul>
                          <li className={getStatusClass(listing.status)}>
                            {getStatusBadge(listing.status)}
                          </li>
                          <li className="category-badg">
                            <i
                              className={getCategoryIcon(listing.category)}
                            ></i>
                            {listing.category}
                          </li>
                          {listing.isFeatured && (
                            <li className="featured-badg">Featured</li>
                          )}
                        </ul>
                      </div>

                      <h1 className="product-title">{listing.title}</h1>

                      <div className="product-img-location">
                        <ul>
                          <li>
                            <i className="flaticon-pin"></i>
                            {listing.municipality
                              ? `${listing.municipality}, `
                              : ""}
                            {listing.province}
                            {listing.neighborhood &&
                              `, ${listing.neighborhood}`}
                          </li>
                        </ul>
                      </div>

                      <div className="product-price">
                        <span>
                          {formatPrice(listing.price, listing.currency)}
                        </span>
                      </div>

                      <div className="product-details-description">
                        <p>{listing.description}</p>
                      </div>

                      <div className="product-details-action">
                        <ul>
                          <li>
                            <a
                              href="#"
                              title="Wishlist"
                              data-bs-toggle="modal"
                              data-bs-target="#liton_wishlist_modal"
                            >
                              <i className="flaticon-heart-1"></i>
                            </a>
                          </li>
                          <li>
                            <a
                              href="#"
                              title="Share"
                              data-bs-toggle="modal"
                              data-bs-target="#liton_share_modal"
                            >
                              <i className="flaticon-share"></i>
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Product Details Tabs */}
                <div className="ltn__product-details-tab-area">
                  <div className="ltn__product-details-tab-menu">
                    <div className="nav">
                      <a
                        className={
                          activeTab === "description" ? "active show" : ""
                        }
                        onClick={() => setActiveTab("description")}
                        style={{ cursor: "pointer" }}
                      >
                        Description
                      </a>
                      <a
                        className={activeTab === "details" ? "active show" : ""}
                        onClick={() => setActiveTab("details")}
                        style={{ cursor: "pointer" }}
                      >
                        Details
                      </a>
                      <a
                        className={activeTab === "contact" ? "active show" : ""}
                        onClick={() => setActiveTab("contact")}
                        style={{ cursor: "pointer" }}
                      >
                        Contact
                      </a>
                    </div>
                  </div>
                  <div className="tab-content">
                    <div
                      className={`tab-pane fade ${
                        activeTab === "description" ? "active show" : ""
                      }`}
                    >
                      <div className="ltn__product-details-tab-content-inner">
                        <h4>About This {listing.category}</h4>
                        <p>{listing.description}</p>

                        {listing.category === "HOUSE" &&
                          listing.houseDetails && (
                            <div className="mt-4">
                              <h5>Property Features</h5>
                              <div className="row">
                                {listing.houseDetails.securityFeatures && (
                                  <div className="col-md-6">
                                    <h6>Security Features</h6>
                                    <ul>
                                      {listing.houseDetails.securityFeatures.map(
                                        (feature: string, index: number) => (
                                          <li key={index}>{feature}</li>
                                        )
                                      )}
                                    </ul>
                                  </div>
                                )}
                                {listing.houseDetails.interiorFeatures && (
                                  <div className="col-md-6">
                                    <h6>Interior Features</h6>
                                    <ul>
                                      {listing.houseDetails.interiorFeatures.map(
                                        (feature: string, index: number) => (
                                          <li key={index}>{feature}</li>
                                        )
                                      )}
                                    </ul>
                                  </div>
                                )}
                                {listing.houseDetails.exteriorFeatures && (
                                  <div className="col-md-6">
                                    <h6>Exterior Features</h6>
                                    <ul>
                                      {listing.houseDetails.exteriorFeatures.map(
                                        (feature: string, index: number) => (
                                          <li key={index}>{feature}</li>
                                        )
                                      )}
                                    </ul>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}

                        {listing.category === "CAR" &&
                          listing.carDetails &&
                          listing.carDetails.features && (
                            <div className="mt-4">
                              <h5>Vehicle Features</h5>
                              <ul>
                                {listing.carDetails.features.map(
                                  (feature: string, index: number) => (
                                    <li key={index}>{feature}</li>
                                  )
                                )}
                              </ul>
                            </div>
                          )}
                      </div>
                    </div>
                    <div
                      className={`tab-pane fade ${
                        activeTab === "details" ? "active show" : ""
                      }`}
                    >
                      <div className="ltn__product-details-tab-content-inner">
                        <div className="row">
                          <div className="col-lg-6">
                            <h4>{listing.category} Details</h4>
                            <ul className="ltn__list-item-2">
                              {details.map((detail, index) => (
                                <li key={index}>
                                  <strong>{detail.label}:</strong>{" "}
                                  {detail.value || "N/A"}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="col-lg-6">
                            <h4>General Information</h4>
                            <ul className="ltn__list-item-2">
                              <li>
                                <strong>Category:</strong> {listing.category}
                              </li>
                              <li>
                                <strong>Status:</strong> {listing.status}
                              </li>
                              <li>
                                <strong>Province:</strong> {listing.province}
                              </li>
                              {listing.municipality && (
                                <li>
                                  <strong>Municipality:</strong>{" "}
                                  {listing.municipality}
                                </li>
                              )}
                              {listing.neighborhood && (
                                <li>
                                  <strong>Neighborhood:</strong>{" "}
                                  {listing.neighborhood}
                                </li>
                              )}
                              <li>
                                <strong>Listed:</strong>{" "}
                                {new Date(
                                  listing.createdAt
                                ).toLocaleDateString()}
                              </li>
                              <li>
                                <strong>Last Updated:</strong>{" "}
                                {new Date(
                                  listing.updatedAt
                                ).toLocaleDateString()}
                              </li>
                              <li>
                                <strong>Featured:</strong>{" "}
                                {listing.isFeatured ? "Yes" : "No"}
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      className={`tab-pane fade ${
                        activeTab === "contact" ? "active show" : ""
                      }`}
                    >
                      <div className="ltn__product-details-tab-content-inner">
                        <div className="row">
                          <div className="col-lg-6">
                            <h4>Contact Information</h4>
                            {listing.user ? (
                              <ul className="ltn__list-item-2">
                                <li>
                                  <strong>Name:</strong>{" "}
                                  {listing.user.firstName}{" "}
                                  {listing.user.lastName}
                                </li>
                                <li>
                                  <strong>Email:</strong> {listing.user.email}
                                </li>
                                {listing.user.phone && (
                                  <li>
                                    <strong>Phone:</strong> {listing.user.phone}
                                  </li>
                                )}
                              </ul>
                            ) : (
                              <p>Contact information not available.</p>
                            )}
                          </div>
                          <div className="col-lg-6">
                            <h4>Send Message</h4>
                            <form>
                              <div className="input-item">
                                <input type="text" placeholder="Your Name" />
                              </div>
                              <div className="input-item">
                                <input type="email" placeholder="Your Email" />
                              </div>
                              <div className="input-item">
                                <input type="tel" placeholder="Your Phone" />
                              </div>
                              <div className="input-item">
                                <textarea
                                  placeholder="Your Message"
                                  rows={4}
                                ></textarea>
                              </div>
                              <button
                                type="submit"
                                className="btn theme-btn-1 btn-effect-1"
                              >
                                Send Message
                              </button>
                            </form>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
              <aside className="sidebar ltn__shop-sidebar">
                <div className="widget ltn__menu-widget">
                  <h4 className="ltn__widget-title">Quick Actions</h4>
                  <ul>
                    <li>
                      <a href="#" className="btn theme-btn-1 btn-effect-1">
                        <i className="fas fa-phone"></i> Call Now
                      </a>
                    </li>
                    <li>
                      <a href="#" className="btn theme-btn-2 btn-effect-2">
                        <i className="fas fa-envelope"></i> Send Email
                      </a>
                    </li>
                    <li>
                      <a href="#" className="btn theme-btn-3 btn-effect-3">
                        <i className="fas fa-heart"></i> Add to Wishlist
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="widget ltn__menu-widget">
                  <h4 className="ltn__widget-title">Property Summary</h4>
                  <div className="ltn__product-details-info">
                    <div className="product-price">
                      <span>
                        {formatPrice(listing.price, listing.currency)}
                      </span>
                    </div>
                    <div className="product-img-location">
                      <ul>
                        <li>
                          <i className="flaticon-pin"></i>
                          {listing.municipality
                            ? `${listing.municipality}, `
                            : ""}
                          {listing.province}
                        </li>
                      </ul>
                    </div>
                    <div className="product-meta">
                      <ul>
                        <li>
                          <strong>Category:</strong> {listing.category}
                        </li>
                        <li>
                          <strong>Status:</strong> {listing.status}
                        </li>
                        <li>
                          <strong>Listed:</strong>{" "}
                          {new Date(listing.createdAt).toLocaleDateString()}
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="widget ltn__menu-widget">
                  <h4 className="ltn__widget-title">Share This Listing</h4>
                  <div className="ltn__social-media">
                    <ul>
                      <li>
                        <a href="#" title="Facebook">
                          <i className="fab fa-facebook-f"></i>
                        </a>
                      </li>
                      <li>
                        <a href="#" title="Twitter">
                          <i className="fab fa-twitter"></i>
                        </a>
                      </li>
                      <li>
                        <a href="#" title="LinkedIn">
                          <i className="fab fa-linkedin"></i>
                        </a>
                      </li>
                      <li>
                        <a href="#" title="WhatsApp">
                          <i className="fab fa-whatsapp"></i>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
      {/* PRODUCT DETAILS AREA END */}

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
        .featured-badg {
          background-color: #ffc107;
          color: #000;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: bold;
        }
        .product-meta ul {
          list-style: none;
          padding: 0;
        }
        .product-meta li {
          margin-bottom: 8px;
        }
      `}</style>
    </div>
  );
}



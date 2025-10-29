"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useListing } from "@/hooks/useListing";
import { FaSpinner, FaHome, FaPlay } from "react-icons/fa";
import ImageSlider from "@/components/ImageSlider";
import { useTimeAgo } from "@/hooks/useTimeAgo";
import PropertyVideo from "@/components/CatagoryForms/PropertyVideo";

export default function ListingDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const { data: listing, isLoading, error } = useListing(id);
  console.log(listing);

  const detailsMap: Record<string, any> = {
    HOUSE: listing?.houseDetails,
    CAR: listing?.carDetails,
    LAND: listing?.landDetails,
    MACHINE: listing?.machineDetails,
  };

  const details = listing ? detailsMap[listing.category] : undefined;

  const car = listing?.carDetails || {};
  const images = listing?.images || [];
  const timeAgo = useTimeAgo(listing?.updatedAt);

  // useEffect(() => {
  //   if (listing && listing.images && listing.images.length > 0) {
  //     // Wait for next tick to ensure DOM is ready
  //     const timer = setTimeout(() => {
  //       // Check if jQuery and slick are available
  //       if (typeof window !== "undefined" && (window as any).$) {
  //         const $ = (window as any).$;
  //         // Initialize the slick carousel
  //         const $slider = $(".ltn__image-slider-5-active");
  //         if ($slider.length && typeof $slider.slick === "function") {
  //           // Destroy existing instance if any
  //           if ($slider.hasClass("slick-initialized")) {
  //             $slider.slick("unslick");
  //           }
  //           // Initialize slick
  //           $slider.slick({
  //             dots: false,
  //             arrows: true,
  //             infinite: true,
  //             speed: 300,
  //             slidesToShow: 1,
  //             slidesToScroll: 1,
  //             prevArrow:
  //               '<a class="slick-prev"><i class="fas fa-arrow-left" alt="Arrow Icon"></i></a>',
  //             nextArrow:
  //               '<a class="slick-next"><i class="fas fa-arrow-right" alt="Arrow Icon"></i></a>',
  //           });
  //         }
  //       }
  //     }, 100);

  //     return () => {
  //       clearTimeout(timer);
  //       // Cleanup slick on unmount
  //       if (typeof window !== "undefined" && (window as any).$) {
  //         const $ = (window as any).$;
  //         const $slider = $(".ltn__image-slider-5-active");
  //         if ($slider.length && $slider.hasClass("slick-initialized")) {
  //           $slider.slick("unslick");
  //         }
  //       }
  //     };
  //   }
  // }, [listing]);

  const backendBaseUrl = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"
  ).replace("/api", "");

  const getImageUrl = (url: string) => {
    if (!url) return "/img/others/16.jpg";
    return url.startsWith("http") ? url : `${backendBaseUrl}${url}`;
  };

  const formatPrice = (price: number, currency: string) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency === "AOA" ? "USD" : currency || "USD",
    }).format(price || 0);

  const customFeaturesArray: string[] = Array.isArray(car.customFeatures)
    ? car.customFeatures
    : car.customFeatures && typeof car.customFeatures === "object"
    ? Object.values(car.customFeatures)
    : [];

  // Combine both arrays
  const allFeatures = [...(car.features || []), ...customFeaturesArray];
  if (isLoading)
    return (
      <div className="col-12 text-center py-5 details">
        <div className="advanced-loading">
          <div className="loader-ring"></div>
          <div className="loading-text">
            <h4>Loading Listings...</h4>
          </div>
        </div>
      </div>
    );

  if (error || !listing)
    return (
      <div className="body-wrapper text-center py-5 details">
        <h2>Listing Not Found</h2>
        <p className="text-danger">
          {error?.message || "The listing you're looking for doesn't exist."}
        </p>
        <Link href="/" className="btn theme-btn-1 btn-effect-1">
          Back to Home
        </Link>
      </div>
    );

  return (
    <div className="details">
      <div className="ltn__utilize-overlay"></div>

      {/* Breadcrumb */}
      <div
        className="ltn__breadcrumb-area text-left bg-overlay-white-30 bg-image mb-0"
        style={{ backgroundImage: `url('/img/bg/14.jpg')` }}
      >
        <div className="container">
          <div className="ltn__breadcrumb-inner">
            <h1 className="page-title">
              {listing?.title || "Property details"}
            </h1>
            <div className="ltn__breadcrumb-list">
              <ul>
                <li>
                  <Link href="/">
                    <span className="ltn__secondary-color">
                      <FaHome />
                    </span>{" "}
                    Home
                  </Link>
                </li>
                <li>{listing?.title}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* IMAGE SLIDER AREA START */}
      <div className="ltn__img-slider-area mb-90">
        <div className="container-fluid">
          {images && images.length > 0 ? (
            <ImageSlider images={images} getImageUrl={getImageUrl} />
          ) : (
            <div className="text-center py-5">
              <p>No images available for this listing.</p>
            </div>
          )}
        </div>
      </div>
      {/* IMAGE SLIDER AREA END */}

      {/* DETAILS AREA */}
      <div className="ltn__shop-details-area pb-10">
        <div className="container">
          <div className="row">
            {/* LEFT CONTENT */}
            <div className="col-lg-8 col-md-12">
              <div className="ltn__shop-details-inner ltn__page-details-inner mb-60">
                <div className="ltn__blog-meta">
                  <ul>
                    <li className="ltn__blog-category">
                      <Link href="#">Featured</Link>
                    </li>
                    <li className="ltn__blog-category">
                      <a className="bg-orange" href="#">
                        For Sale
                      </a>
                    </li>
                    <li className="ltn__blog-date">
                      <i className="far fa-calendar-alt"></i>
                      {timeAgo}
                    </li>
                  </ul>
                </div>

                <h1>{listing?.title}</h1>
                <label>
                  <span className="ltn__secondary-color">
                    <FaHome />
                  </span>{" "}
                  {listing?.province || "N/A"}
                </label>

                <h4 className="title-2 mt-20">Description</h4>
                <div className="col-md-8">
                  <p>{listing?.description || "No description available."}</p>
                </div>

                <h4 className="title-2">Price</h4>
                <p>
                  <strong>
                    {formatPrice(listing?.price, listing?.currency)}
                  </strong>
                </p>

                {/* CAR DETAILS */}
                {listing.category === "CAR" && (
                  <>
                    <h4 className="title-2">Car Details</h4>
                    <div className="property-detail-info-list section-bg-1 clearfix mb-60">
                      <ul>
                        <li>
                          <label>Make:</label> <span>{car.make}</span>
                        </li>
                        <li>
                          <label>Model:</label> <span>{car.model}</span>
                        </li>
                        <li>
                          <label>Trim:</label> <span>{car.trimLevel}</span>
                        </li>
                        <li>
                          <label>Year:</label>{" "}
                          <span>{car.manufactureYear}</span>
                        </li>
                        <li>
                          <label>Transmission:</label>{" "}
                          <span>{car.transmission}</span>
                        </li>
                      </ul>
                      <ul>
                        <li>
                          <label>Mileage:</label> <span>{car.mileage} km</span>
                        </li>
                        <li>
                          <label>Condition:</label> <span>{car.condition}</span>
                        </li>
                        <li>
                          <label>Fuel Type:</label> <span>{car.fuelType}</span>
                        </li>
                        <li>
                          <label>Color:</label> <span>{car.color}</span>
                        </li>
                        <li>
                          <label>Origin:</label>{" "}
                          <span>{car.vehicleOrigin}</span>
                        </li>
                      </ul>
                    </div>
                  </>
                )}

                {/* HOUSE DETAILS */}
                {listing.category === "HOUSE" && listing.houseDetails && (
                  <>
                    <h4 className="title-2">House Details</h4>
                    <div className="property-detail-info-list section-bg-1 clearfix mb-60">
                      <div className="row">
                        <ul className="col-md-6">
                          {listing.houseDetails.houseType && (
                            <li>
                              <label>House Type:</label>{" "}
                              <span>{listing.houseDetails.houseType}</span>
                            </li>
                          )}
                          {listing.houseDetails.bedrooms != null && (
                            <li>
                              <label>Bedrooms:</label>{" "}
                              <span>{listing.houseDetails.bedrooms}</span>
                            </li>
                          )}
                          {listing.houseDetails.bathrooms != null && (
                            <li>
                              <label>Bathrooms:</label>{" "}
                              <span>{listing.houseDetails.bathrooms}</span>
                            </li>
                          )}
                          {listing.houseDetails.livingArea != null && (
                            <li>
                              <label>Living Area:</label>{" "}
                              <span>{listing.houseDetails.livingArea} m²</span>
                            </li>
                          )}
                          {listing.houseDetails.plotSize != null && (
                            <li>
                              <label>Plot Size:</label>{" "}
                              <span>{listing.houseDetails.plotSize} m²</span>
                            </li>
                          )}
                        </ul>
                        <ul className="col-md-6">
                          {listing.houseDetails.waterSource && (
                            <li>
                              <label>Water Source:</label>{" "}
                              <span>{listing.houseDetails.waterSource}</span>
                            </li>
                          )}
                          {listing.houseDetails.hasWaterTank != null && (
                            <li>
                              <label>Has Water Tank:</label>{" "}
                              <span>
                                {listing.houseDetails.hasWaterTank
                                  ? "Yes"
                                  : "No"}
                              </span>
                            </li>
                          )}
                          {listing.houseDetails.hasGenerator != null && (
                            <li>
                              <label>Has Generator:</label>{" "}
                              <span>
                                {listing.houseDetails.hasGenerator
                                  ? "Yes"
                                  : "No"}
                              </span>
                            </li>
                          )}
                        </ul>
                      </div>
                    </div>
                  </>
                )}

                {/* LAND DETAILS */}
                {/* LAND DETAILS */}
                {listing.category === "LAND" && listing.landDetails && (
                  <>
                    <h4 className="title-2 mb-3">Land Details</h4>
                    <div className="property-detail-info-list section-bg-1 clearfix mb-60 p-3 rounded shadow-sm">
                      <div className="row">
                        {/* Left Column */}
                        <div className="col-md-6">
                          <ul className="list-unstyled mb-0">
                            {listing.landDetails.totalArea > 0 && (
                              <li className="d-flex justify-content-between mb-2">
                                <span className="fw-semibold text-secondary">
                                  Total Area:
                                </span>
                                <span className="text-dark">
                                  {listing.landDetails.totalArea}{" "}
                                  {listing.landDetails.areaUnit || ""}
                                </span>
                              </li>
                            )}
                            {listing.landDetails.landPurpose && (
                              <li className="d-flex justify-content-between mb-2">
                                <span className="fw-semibold text-secondary">
                                  Land Purpose:
                                </span>
                                <span className="text-dark">
                                  {listing.landDetails.landPurpose}
                                </span>
                              </li>
                            )}
                            {listing.landDetails.topography && (
                              <li className="d-flex justify-content-between mb-2">
                                <span className="fw-semibold text-secondary">
                                  Topography:
                                </span>
                                <span className="text-dark">
                                  {listing.landDetails.topography}
                                </span>
                              </li>
                            )}
                            {listing.landDetails.previousUse && (
                              <li className="d-flex justify-content-between mb-2">
                                <span className="fw-semibold text-secondary">
                                  Previous Use:
                                </span>
                                <span className="text-dark">
                                  {listing.landDetails.previousUse}
                                </span>
                              </li>
                            )}
                            {listing.landDetails.documentType && (
                              <li className="d-flex justify-content-between mb-2">
                                <span className="fw-semibold text-secondary">
                                  Document Type:
                                </span>
                                <span className="text-dark">
                                  {listing.landDetails.documentType}
                                </span>
                              </li>
                            )}
                          </ul>
                        </div>

                        {/* Right Column */}
                        <div className="col-md-6">
                          <ul className="list-unstyled mb-0">
                            {listing.landDetails.isDemarcated && (
                              <li className="d-flex justify-content-between mb-2">
                                <span className="fw-semibold text-secondary">
                                  Demarcated:
                                </span>
                                <span className="text-dark">Yes</span>
                              </li>
                            )}
                            {listing.landDetails.hasIrrigationSystem && (
                              <li className="d-flex justify-content-between mb-2">
                                <span className="fw-semibold text-secondary">
                                  Irrigation System:
                                </span>
                                <span className="text-dark">Yes</span>
                              </li>
                            )}
                            {listing.landDetails.soilTested && (
                              <li className="d-flex justify-content-between mb-2">
                                <span className="fw-semibold text-secondary">
                                  Soil Tested:
                                </span>
                                <span className="text-dark">Yes</span>
                              </li>
                            )}
                            {listing.landDetails.distanceFromMainRoad > 0 && (
                              <li className="d-flex justify-content-between mb-2">
                                <span className="fw-semibold text-secondary">
                                  Distance from Main Road:
                                </span>
                                <span className="text-dark">
                                  {listing.landDetails.distanceFromMainRoad} m
                                </span>
                              </li>
                            )}
                            {listing.landDetails.soilType && (
                              <li className="d-flex justify-content-between mb-2">
                                <span className="fw-semibold text-secondary">
                                  Soil Type:
                                </span>
                                <span className="text-dark">
                                  {listing.landDetails.soilType}
                                </span>
                              </li>
                            )}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* MACHINE DETAILS */}
                {listing.category === "MACHINE" && listing.machineDetails && (
                  <>
                    <h4 className="title-2 mb-3">Machine Details</h4>
                    <div className="property-detail-info-list section-bg-1 p-3 rounded mb-60">
                      <div className="row">
                        {/* Left Column */}
                        <div className="col-12 col-md-6 mb-3 mb-md-0">
                          {listing.machineDetails.machineType && (
                            <p>
                              <strong>Machine Type:</strong>{" "}
                              {listing.machineDetails.machineType}
                            </p>
                          )}
                          {listing.machineDetails.modelNumber && (
                            <p>
                              <strong>Model Number:</strong>{" "}
                              {listing.machineDetails.modelNumber}
                            </p>
                          )}
                          {listing.machineDetails.condition && (
                            <p>
                              <strong>Condition:</strong>{" "}
                              {listing.machineDetails.condition}
                            </p>
                          )}
                          {listing.machineDetails.manufactureYear && (
                            <p>
                              <strong>Manufacture Year:</strong>{" "}
                              {listing.machineDetails.manufactureYear}
                            </p>
                          )}
                          {listing.machineDetails.hoursOfUse && (
                            <p>
                              <strong>Hours of Use:</strong>{" "}
                              {listing.machineDetails.hoursOfUse} hrs
                            </p>
                          )}
                          {listing.machineDetails.workingCapacity && (
                            <p>
                              <strong>Working Capacity:</strong>{" "}
                              {listing.machineDetails.workingCapacity}
                            </p>
                          )}
                        </div>

                        {/* Right Column */}
                        <div className="col-12 col-md-6">
                          {listing.machineDetails.specifications && (
                            <p>
                              <strong>Specifications:</strong>{" "}
                              {listing.machineDetails.specifications}
                            </p>
                          )}
                          {listing.machineDetails.serviceHistory !==
                            undefined && (
                            <p>
                              <strong>Service History:</strong>{" "}
                              {listing.machineDetails.serviceHistory
                                ? "Yes"
                                : "No"}
                            </p>
                          )}
                          {listing.machineDetails.reasonForSale && (
                            <p>
                              <strong>Reason for Sale:</strong>{" "}
                              {listing.machineDetails.reasonForSale}
                            </p>
                          )}
                          {listing.machineDetails.sparePartsAvailability && (
                            <p>
                              <strong>Spare Parts Availability:</strong>{" "}
                              {listing.machineDetails.sparePartsAvailability}
                            </p>
                          )}
                          {listing.machineDetails.currentLocation && (
                            <p>
                              <strong>Current Location:</strong>{" "}
                              {listing.machineDetails.currentLocation}
                            </p>
                          )}
                          {listing.machineDetails.additionalInformation && (
                            <p>
                              <strong>Additional Information:</strong>{" "}
                              {listing.machineDetails.additionalInformation}
                            </p>
                          )}
                          {listing.machineDetails.customFeatures?.length >
                            0 && (
                            <p>
                              <strong>Custom Features:</strong>{" "}
                              {listing.machineDetails.customFeatures.join(", ")}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* FEATURES */}
                {/* House Feaures FEATURES */}
                <h4 className="title-2 mb-10">Features</h4>
                <div className="property-details-amenities mb-60">
                  <div className="row">
                    {/* Interior Features */}
                    {listing?.houseDetails?.interiorFeatures?.length > 0 && (
                      <div className="col-12 mb-3">
                        <h5 className="mb-2">Interior Features</h5>
                        <div className="row">
                          {listing.houseDetails.interiorFeatures.map(
                            (feature: string, idx: number) => (
                              <div
                                className="col-lg-4 col-md-6 mb-2"
                                key={`interior-${idx}`}
                              >
                                <label className="checkbox-item">
                                  {feature}
                                  <input type="checkbox" checked readOnly />
                                  <span className="checkmark"></span>
                                </label>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}

                    {/* Exterior Features */}
                    {listing?.houseDetails?.exteriorFeatures?.length > 0 && (
                      <div className="col-12 mb-3">
                        <h5 className="mb-2">Exterior Features</h5>
                        <div className="row">
                          {listing.houseDetails.exteriorFeatures.map(
                            (feature: string, idx: number) => (
                              <div
                                className="col-lg-4 col-md-6 mb-2"
                                key={`exterior-${idx}`}
                              >
                                <label className="checkbox-item">
                                  {feature}
                                  <input type="checkbox" checked readOnly />
                                  <span className="checkmark"></span>
                                </label>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}

                    {/* Security Features */}
                    {listing?.houseDetails?.securityFeatures?.length > 0 && (
                      <div className="col-12 mb-3">
                        <h5 className="mb-2">Security Features</h5>
                        <div className="row">
                          {listing.houseDetails.securityFeatures.map(
                            (feature: string, idx: number) => (
                              <div
                                className="col-lg-4 col-md-6 mb-2"
                                key={`security-${idx}`}
                              >
                                <label className="checkbox-item">
                                  {feature}
                                  <input type="checkbox" checked readOnly />
                                  <span className="checkmark"></span>
                                </label>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}

                    {/* Utility Features */}
                    {(listing?.houseDetails?.hasGenerator ||
                      listing?.houseDetails?.hasInverter ||
                      listing?.houseDetails?.hasWaterTank) && (
                      <div className="col-12 mb-3">
                        <h5 className="mb-2">Utility Features</h5>
                        <div className="row">
                          {listing.houseDetails.hasGenerator && (
                            <div className="col-lg-4 col-md-6 mb-2">
                              <label className="checkbox-item">
                                Generator
                                <input type="checkbox" checked readOnly />
                                <span className="checkmark"></span>
                              </label>
                            </div>
                          )}
                          {listing.houseDetails.hasInverter && (
                            <div className="col-lg-4 col-md-6 mb-2">
                              <label className="checkbox-item">
                                Inverter
                                <input type="checkbox" checked readOnly />
                                <span className="checkmark"></span>
                              </label>
                            </div>
                          )}
                          {listing.houseDetails.hasWaterTank && (
                            <div className="col-lg-4 col-md-6 mb-2">
                              <label className="checkbox-item">
                                Water Tank
                                <input type="checkbox" checked readOnly />
                                <span className="checkmark"></span>
                              </label>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Additional Information */}
                    {listing?.houseDetails?.additionalInformation && (
                      <div className="col-12">
                        <h5 className="mb-2">Additional Information</h5>
                        <p>{listing.houseDetails.additionalInformation}</p>
                      </div>
                    )}
                  </div>
                </div>
                {/* MACHINE FEATURES */}
                {(listing?.machineDetails?.features?.length > 0 ||
                  listing?.machineDetails?.customFeatures?.length > 0) && (
                  <>
                    <h4 className="title-2 mb-10">Features</h4>
                    <div className="property-details-amenities mb-60">
                      <div className="row">
                        <div className="col-12 mb-3">
                          <div className="row">
                            {/* Predefined Features */}
                            {listing.machineDetails.features?.map(
                              (feature: string, idx: number) => (
                                <div
                                  className="col-lg-4 col-md-6 mb-2"
                                  key={`feature-${idx}`}
                                >
                                  <label className="checkbox-item">
                                    {feature}
                                    <input type="checkbox" checked readOnly />
                                    <span className="checkmark"></span>
                                  </label>
                                </div>
                              )
                            )}

                            {/* Custom Features */}
                            {listing.machineDetails.customFeatures?.map(
                              (feature: string, idx: number) => (
                                <div
                                  className="col-lg-4 col-md-6 mb-2"
                                  key={`custom-feature-${idx}`}
                                >
                                  <label className="checkbox-item">
                                    {feature}
                                    <input type="checkbox" checked readOnly />
                                    <span className="checkmark"></span>
                                  </label>
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* CAR FEATURES */}
                {listing?.category === "CAR" && listing.carDetails && (
                  <>
                    <h4 className="title-2 mb-10">Features</h4>
                    <div className="property-details-amenities mb-60">
                      <div className="row">
                        {/* Car Features */}
                        {listing.carDetails.features?.length > 0 && (
                          <div className="col-12 mb-3">
                            <h5 className="mb-2">Car Features</h5>
                            <div className="row">
                              {listing.carDetails.features.map(
                                (feature: string, idx: number) => (
                                  <div
                                    className="col-lg-4 col-md-6 mb-2"
                                    key={`car-feature-${idx}`}
                                  >
                                    <label className="checkbox-item">
                                      {feature}
                                      <input type="checkbox" checked readOnly />
                                      <span className="checkmark"></span>
                                    </label>
                                  </div>
                                )
                              )}
                            </div>
                          </div>
                        )}

                        {/* Reason for Selling */}
                        {listing.carDetails.reasonForSelling && (
                          <div className="col-md-8 mb-3">
                            <h5 className="title-2 mb-10">
                              Additional Information
                            </h5>
                            <p>{listing.carDetails.reasonForSelling}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                )}
                {/* LAND FEATURES */}
                {(listing?.landDetails?.customFeatures?.length > 0 ||
                  listing?.landDetails?.agriculturalSupport?.length > 0) && (
                  <>
                    <h4 className="title-2 mb-10">Features</h4>
                    <div className="property-details-amenities mb-60">
                      <div className="row">
                        <div className="col-12 mb-3">
                          <div className="row">
                            {/* Agricultural Support */}
                            {listing.landDetails.agriculturalSupport?.map(
                              (feature: string, idx: number) => (
                                <div
                                  className="col-lg-4 col-md-6 mb-2"
                                  key={`agri-${idx}`}
                                >
                                  <label className="checkbox-item">
                                    {feature}
                                    <input type="checkbox" checked readOnly />
                                    <span className="checkmark"></span>
                                  </label>
                                </div>
                              )
                            )}

                            {/* Custom Features */}
                            {listing.landDetails.customFeatures?.map(
                              (feature: string, idx: number) => (
                                <div
                                  className="col-lg-4 col-md-6 mb-2"
                                  key={`custom-${idx}`}
                                >
                                  <label className="checkbox-item">
                                    {feature}
                                    <input type="checkbox" checked readOnly />
                                    <span className="checkmark"></span>
                                  </label>
                                </div>
                              )
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Additional Information */}
                      {listing.landDetails.additionalInformation && (
                        <div className="col-12 mt-3">
                          <h5 className="mb-2">Additional Information</h5>
                          <p>{listing.landDetails.additionalInformation}</p>
                        </div>
                      )}
                    </div>
                  </>
                )}

                <div>{<PropertyVideo listing={listing} />}</div>
              </div>
            </div>

            {/* RIGHT SIDEBAR */}
            <div className="col-lg-4">
              <aside className="sidebar ltn__shop-sidebar">
                <div className="widget ltn__form-widget">
                  <h4 className="ltn__widget-title ltn__widget-title-border-2">
                    Drop Message For Booking
                  </h4>
                  <form>
                    <input type="text" placeholder="Your Name*" />
                    <input type="email" placeholder="Your Email*" />
                    <textarea placeholder="Write Message..."></textarea>
                    <button type="submit" className="btn theme-btn-1">
                      Send Message
                    </button>
                  </form>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

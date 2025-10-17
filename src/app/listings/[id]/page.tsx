"use client";

import React, { useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useListing } from "@/hooks/useListing";
import { FaSpinner, FaHome, FaPlay } from "react-icons/fa";
import { FlagTriangleLeft } from "lucide-react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function ListingDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const { data: listing, isLoading, error } = useListing(id);

  // Initialize carousel when images are loaded
  useEffect(() => {
    if (listing && listing.images && listing.images.length > 0) {
      // Wait for next tick to ensure DOM is ready
      const timer = setTimeout(() => {
        // Check if jQuery and slick are available
        if (typeof window !== "undefined" && (window as any).$) {
          const $ = (window as any).$;
          // Initialize the slick carousel
          const $slider = $(".ltn__image-slider-5-active");
          if ($slider.length && typeof $slider.slick === "function") {
            // Destroy existing instance if any
            if ($slider.hasClass("slick-initialized")) {
              $slider.slick("unslick");
            }
            // Initialize slick
            $slider.slick({
              dots: false,
              arrows: true,
              infinite: true,
              speed: 300,
              slidesToShow: 1,
              slidesToScroll: 1,
              prevArrow:
                '<a class="slick-prev"><i class="fas fa-arrow-left" alt="Arrow Icon"></i></a>',
              nextArrow:
                '<a class="slick-next"><i class="fas fa-arrow-right" alt="Arrow Icon"></i></a>',
            });
          }
        }
      }, 100);

      return () => {
        clearTimeout(timer);
        // Cleanup slick on unmount
        if (typeof window !== "undefined" && (window as any).$) {
          const $ = (window as any).$;
          const $slider = $(".ltn__image-slider-5-active");
          if ($slider.length && $slider.hasClass("slick-initialized")) {
            $slider.slick("unslick");
          }
        }
      };
    }
  }, [listing]);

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

  if (isLoading)
    return (
      <div className="body-wrapper text-center py-5">
        <FaSpinner className="spinner" size={40} />
        <p className="mt-3">Loading listing details...</p>
      </div>
    );

  if (error || !listing)
    return (
      <div className="body-wrapper text-center py-5">
        <h2>Listing Not Found</h2>
        <p className="text-danger">
          {error?.message || "The listing you're looking for doesn't exist."}
        </p>
        <Link href="/" className="btn theme-btn-1 btn-effect-1">
          Back to Home
        </Link>
      </div>
    );

  const car = listing.carDetails || {};
  const images = listing.images || [];
  const customFeaturesArray: string[] = Array.isArray(car.customFeatures)
    ? car.customFeatures
    : car.customFeatures
    ? Object.values(car.customFeatures)
    : [];

  // Combine both arrays
  const allFeatures = [...(car.features || []), ...customFeaturesArray];

  return (
    <div>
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

      {/* Image Slider (slick style) */}
      <div className="ltn__img-slider-area mb-90 position-relative">
        <div className="container-fluid">
          <div className="row ltn__image-slider-5-active slick-arrow-1 slick-arrow-1-inner ltn__no-gutter-all">
            {images.map((url, i) => (
              <div className="col-lg-12" key={i}>
                <div
                  className="ltn__img-slide-item-4"
                  style={{
                    width: "100%",
                    height: "500px",
                    overflow: "hidden",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <a href={getImageUrl(url)} data-rel="lightcase:myCollection">
                    <Image
                      src={getImageUrl(url)}
                      alt={`Image ${i}`}
                      width={1200}
                      height={800}
                      style={{
                        objectFit: "cover",
                        width: "100%",
                        height: "100%",
                      }}
                    />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="ltn__shop-details-area pb-10">
        <div className="container">
          <div className="row">
            {/* Left content */}
            <div className="col-lg-8 col-md-12">
              <div className="ltn__shop-details-inner ltn__page-details-inner mb-60">
                <h1>{listing?.title}</h1>
                <label>
                  <span className="ltn__secondary-color">
                    <FaHome />
                  </span>{" "}
                  {listing?.province || "N/A"}
                </label>

                <h4 className="title-2 mt-20">Description</h4>
                <p>{listing?.description || "No description available."}</p>

                <h4 className="title-2">Price</h4>
                <p>
                  <strong>
                    {formatPrice(listing?.price, listing?.currency)}
                  </strong>
                </p>

                {/* Car Details */}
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

                {/* Features */}
                {allFeatures.length > 0 && (
                  <>
                    <h4 className="title-2">Features</h4>
                    <div className="row mb-45">
                      {allFeatures.map((f: string, i: number) => (
                        <div className="col-lg-4 col-md-6" key={i}>
                          <label className="checkbox-item">
                            {f}
                            <input type="checkbox" checked readOnly />
                            <span className="checkmark"></span>
                          </label>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {/* Additional Info */}
                {car.additionalInformation && (
                  <>
                    <h4 className="title-2">Additional Information</h4>
                    <p>{car.additionalInformation}</p>
                  </>
                )}

                {/* From Our Gallery (dynamic) */}
                <h4 className="title-2">From Our Gallery</h4>
                <div className="ltn__property-details-gallery mb-30">
                  <div className="row">
                    {images.slice(0, 2).map((url, i) => (
                      <div className="col-md-6" key={i}>
                        <a
                          href={getImageUrl(url)}
                          data-rel="lightcase:myCollection"
                        >
                          <Image
                            className="mb-30"
                            src={getImageUrl(url)}
                            alt={`Gallery Image ${i}`}
                            width={600}
                            height={400}
                            style={{ width: "100%", height: "auto" }}
                          />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Video */}
                {listing.videos?.length > 0 && (
                  <>
                    <h4 className="title-2">Property Video</h4>
                    <div
                      className="ltn__video-bg-img ltn__video-popup-height-500 bg-overlay-black-50 bg-image mb-60"
                      style={{
                        backgroundImage: `url(${getImageUrl(images[0])})`,
                      }}
                    >
                      <a
                        className="ltn__video-icon-2"
                        href={listing.videos[0]}
                        data-rel="lightcase:myCollection"
                      >
                        <FaPlay />
                      </a>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Right sidebar */}
            <div className="col-lg-4">
              <aside className="sidebar ltn__shop-sidebar">
                {/* Message Form */}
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

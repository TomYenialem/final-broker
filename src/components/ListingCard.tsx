"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Listing } from "@/hooks/usePublicListings";

interface ListingCardProps {
  listing: Listing;
  layout?: "three" | "two" | "single";
}

const ListingCard: React.FC<ListingCardProps> = ({
  listing,
  layout = "two",
}) => {
  const backendBaseUrl = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"
  ).replace("/api", "");

  const getImageUrl = (images: string[]) => {
    if (images && images.length > 0) {
      const imageUrl = images[0];
      if (imageUrl.startsWith("http")) {
        return imageUrl;
      }
      return `${backendBaseUrl}${imageUrl}`;
    }
    return "/img/product-3/1.jpg";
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

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case "CAR":
        return "Vehicle";
      case "HOUSE":
        return "House";
      case "LAND":
        return "Land";
      case "MACHINE":
        return "Equipment";
      default:
        return "Property";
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
        return "";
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
    const details = [];
    if (listing.category === "CAR" && listing.carDetails) {
      details.push(
        { label: "Year", value: listing.carDetails.manufactureYear },
        { label: "Mileage", value: `${listing.carDetails.mileage || 0} km` },
        { label: "Fuel", value: listing.carDetails.fuelType }
      );
    } else if (listing.category === "HOUSE" && listing.houseDetails) {
      details.push(
        { label: "Bedrooms", value: listing.houseDetails.bedrooms },
        { label: "Bathrooms", value: listing.houseDetails.bathrooms },
        { label: "Area", value: `${listing.houseDetails.livingArea || 0} m²` }
      );
    } else if (listing.category === "LAND" && listing.landDetails) {
      details.push(
        {
          label: "Area",
          value: `${listing.landDetails.totalArea || 0} ${
            listing.landDetails.areaUnit || "m²"
          }`,
        },
        { label: "Purpose", value: listing.landDetails.landPurpose },
        { label: "Topography", value: listing.landDetails.topography }
      );
    } else if (listing.category === "MACHINE" && listing.machineDetails) {
      details.push(
        { label: "Type", value: listing.machineDetails.machineType },
        { label: "Model", value: listing.machineDetails.model },
        { label: "Condition", value: listing.machineDetails.condition }
      );
    }

    return details;
  };

  const details = getListingDetails();

  // 👇 Layout logic
  // 👇 Dynamic layout mapping
  const columnClass =
    layout === "single"
      ? "col-12"
      : layout === "two"
      ? "col-lg-6 col-sm-6 col-12"
      : layout === "three"
      ? "col-lg-4 col-sm-6 col-12"
      : "col-lg-6 col-sm-6 col-12"; // ✅ default fallback (2 per row)

  return (
    <div className={columnClass}>
      <div className="ltn__product-item ltn__product-item-4 ltn__product-item-5 text-center---">
        {/* ✅ Uniform Aspect Ratio */}
        <div
          className="product-img"
          style={{ aspectRatio: "4 / 3", overflow: "hidden" }}
        >
          <Link href={`/listings/${listing.id}`}>
            <Image
              src={getImageUrl(listing.images)}
              alt={listing.title}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              style={{
                objectFit: "cover",
                width: "100%",
                height: "100%",
              }}
            />
          </Link>
        </div>

        <div className="product-info p-2">
          <div className="product-badge">
            <ul>
              {/* Status Badge */}
              <li
                className={`ltn__blog-category m-2 mb-5 ${getStatusClass(
                  listing.status
                )}`}
              >
                <a href="#" className="bg-orange">
                  {getStatusBadge(listing.status)}
                </a>
              </li>
              <li className={`ltn__blog-category category-badg`}>
                <a href="#">
                  <i className={getCategoryIcon(listing.category)}></i>
                  {getCategoryBadge(listing.category)}
                </a>
              </li>
            </ul>
          </div>

          <h2 className="product-title">
            <Link href={`/listings/${listing.id}`}>{listing.title}</Link>
          </h2>

          <div className="product-img-location">
            <ul>
              <li>
                <Link href={`/listings/${listing.id}`}>
                  <i className="flaticon-pin"></i>
                  {listing.municipality ? `${listing.municipality}, ` : ""}
                  {listing.province}
                </Link>
              </li>
            </ul>
          </div>

          {details.length > 0 && (
            <ul className="ltn__list-item-2--- ltn__list-item-2-before--- ltn__plot-brief">
              {details.slice(0, 3).map((detail, index) => (
                <li key={index}>
                  <span>{detail.value || "N/A"}</span>
                  {detail.label}
                </li>
              ))}
            </ul>
          )}

          <div className="product-hover-action">
            <ul>
              <li>
                <a
                  href="#"
                  title="Quick View"
                  data-bs-toggle="modal"
                  data-bs-target="#quick_view_modal"
                >
                  <i className="flaticon-expand"></i>
                </a>
              </li>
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
                <Link href={`/listings/${listing.id}`} title="Product Details">
                  <i className="flaticon-add"></i>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="product-info-bottom">
          <div className="product-price">
            <span>
              {formatPrice(listing.price, listing.currency)}
              {listing.status === "ACTIVE" && <label>/Total</label>}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;

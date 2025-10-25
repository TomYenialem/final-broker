// 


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
    if (images?.length > 0) {
      const imageUrl = images[0];
      return imageUrl.startsWith("http")
        ? imageUrl
        : `${backendBaseUrl}${imageUrl}`;
    }
    return "/img/product-3/1.jpg";
  };

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case "CAR":
        return { label: "Vehicle", icon: "fas fa-car" };
      case "HOUSE":
        return { label: "House", icon: "fas fa-home" };
      case "LAND":
        return { label: "Land", icon: "fas fa-tree" };
      case "MACHINE":
        return { label: "Equipment", icon: "fas fa-cogs" };
      default:
        return { label: "Property", icon: "fas fa-building" };
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return "For Sale";
      case "SOLD":
        return "Sold";
      case "PENDING":
        return "Pending";
      default:
        return "Available";
    }
  };

  const formatPrice = (price: number, currency: string) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency === "AOA" ? "USD" : currency,
    }).format(price);

  const details = (() => {
    if (listing.category === "CAR" && listing.carDetails)
      return [
        { label: "Year", value: listing.carDetails.manufactureYear },
        { label: "Mileage", value: `${listing.carDetails.mileage || 0} km` },
        { label: "Fuel", value: listing.carDetails.fuelType },
      ];
    if (listing.category === "HOUSE" && listing.houseDetails)
      return [
        { label: "Bedrooms", value: listing.houseDetails.bedrooms },
        { label: "Bathrooms", value: listing.houseDetails.bathrooms },
        { label: "Area", value: `${listing.houseDetails.livingArea || 0} m²` },
      ];
    if (listing.category === "LAND" && listing.landDetails)
      return [
        {
          label: "Area",
          value: `${listing.landDetails.totalArea || 0} ${
            listing.landDetails.areaUnit || "m²"
          }`,
        },
        { label: "Purpose", value: listing.landDetails.landPurpose },
      ];
    if (listing.category === "MACHINE" && listing.machineDetails)
      return [
        { label: "Type", value: listing.machineDetails.machineType },
        { label: "Model", value: listing.machineDetails.model },
      ];
    return [];
  })();

  const columnClass =
    layout === "single"
      ? "col-12"
      : layout === "two"
      ? "col-lg-6 col-md-6 col-sm-12"
      : "col-lg-4 col-md-6 col-sm-12";

  const category = getCategoryBadge(listing.category);
  const status = getStatusLabel(listing.status);

  return (
    <div className={`${columnClass} mb-4`}>
      <div className="listing-card card shadow-sm border-0 h-100">
        {/* Image */}
        <div className="position-relative image-wrapper">
          <Link href={`/listings/${listing.id}`}>
            <Image
              src={getImageUrl(listing.images)}
              alt={listing.title}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="card-img-top object-fit-cover"
            />
          </Link>

          {/* Inline small badges */}
          <div className="position-absolute top-0 start-0 m-2 d-flex gap-2">
            <span className="badge  p-1" style={{ backgroundColor: "#FF5A3C" }}>
              {status}
            </span>
            <span className="badge bg-dark d-flex align-items-center gap-1">
              <i className={category.icon}></i> {category.label}
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="card-body d-flex flex-column justify-content-between">
          <div>
            <h5 className="card-title mb-2 text-truncate">
              <Link
                href={`/listings/${listing.id}`}
                className="text-decoration-none text-dark"
              >
                {listing.title}
              </Link>
            </h5>

            <ul>
              <li>
                <Link href={`/listings/${listing.id}`}>
                  <i className="flaticon-pin text-danger"></i>
                  {listing.municipality ? `${listing.municipality}, ` : ""}
                  {listing.province}
                </Link>
              </li>
            </ul>

            {details.length > 0 && (
              <ul className="list-inline small text-muted mb-3">
                {details.slice(0, 3).map((d, i) => (
                  <li key={i} className="list-inline-item me-3">
                    <strong>{d.value}</strong> {d.label}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-auto border-top pt-2 d-flex justify-content-between align-items-center">
            <span className="fw-bold fs-6 text-dark">
              {formatPrice(listing.price, listing.currency)}
            </span>
            <Link
              href={`/listings/${listing.id}`}
              className="btn btn-sm btn-outline-danger rounded-pill px-3"
            >
              View
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;

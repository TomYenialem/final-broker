"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { usePublicListings } from "@/hooks/usePublicListings";
import { FaSpinner } from "react-icons/fa";
import Link from "next/link";
import { LayoutGrid, List } from "lucide-react";
import { BsChevronDoubleLeft, BsChevronDoubleRight } from "react-icons/bs";
import ListingCard from "@/components/ListingCard";

interface CatagoryDetailProps {
  selectedCategory: string;
}

export default function CatagoryDetail({
  selectedCategory,
}: CatagoryDetailProps) {
  const [filters, setFilters] = useState({
    category: selectedCategory !== "All" ? selectedCategory : undefined,
    status: "ACTIVE",
    page: 1,
    limit: 9,
  });

  const [isPageLoading, setIsPageLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Dynamic filters state
  const [carFilters, setCarFilters] = useState({
    condition: "",
    fuelType: "",
    transmission: "",
  });

  const [houseFilters, setHouseFilters] = useState({
    houseType: "",
    condition: "",
  });

  const [landFilters, setLandFilters] = useState({
    landPurpose: "",
    soilType: "",
  });

  const [machineFilters, setMachineFilters] = useState({
    condition: "",
  });

  const { data, isLoading, error } = usePublicListings(filters);
  const listings = data?.data || [];

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Handle page change
  const handlePageChange = (page: number) => {
    setIsPageLoading(true);
    setFilters((prev) => ({ ...prev, page }));
    setTimeout(() => {
      scrollToTop();
      setIsPageLoading(false);
    }, 100);
  };

  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters((prev) => ({
      ...prev,
      search: searchQuery || undefined,
      page: 1,
    }));
    scrollToTop();
  };

  // Handle dynamic filters
  const handleCarFilter = (filterType: string, value: string) => {
    setCarFilters((prev) => ({ ...prev, [filterType]: value }));
    setFilters((prev) => ({
      ...prev,
      [`car_${filterType}`]: value || undefined,
      page: 1,
    }));
    scrollToTop();
  };

  const handleHouseFilter = (filterType: string, value: string) => {
    setHouseFilters((prev) => ({ ...prev, [filterType]: value }));
    setFilters((prev) => ({
      ...prev,
      [`house_${filterType}`]: value || undefined,
      page: 1,
    }));
    scrollToTop();
  };

  const handleLandFilter = (filterType: string, value: string) => {
    setLandFilters((prev) => ({ ...prev, [filterType]: value }));
    setFilters((prev) => ({
      ...prev,
      [`land_${filterType}`]: value || undefined,
      page: 1,
    }));
    scrollToTop();
  };

  const handleMachineFilter = (filterType: string, value: string) => {
    setMachineFilters((prev) => ({ ...prev, [filterType]: value }));
    setFilters((prev) => ({
      ...prev,
      [`machine_${filterType}`]: value || undefined,
      page: 1,
    }));
    scrollToTop();
  };

  // Pagination component
  const renderPagination = () => {
    if (!data?.meta || data.meta.totalPages <= 1) return null;

    const currentPage = filters.page;
    const totalPages = data.meta.totalPages;
    const pages = [];

    // Previous button
    pages.push(
      <li key="prev">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            if (currentPage > 1) handlePageChange(currentPage - 1);
          }}
          className={currentPage === 1 ? "disabled" : ""}
        >
          <BsChevronDoubleLeft className="w-5 h-5" />
        </a>
      </li>
    );

    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= currentPage - 1 && i <= currentPage + 1)
      ) {
        pages.push(
          <li key={i} className={currentPage === i ? "active" : ""}>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                handlePageChange(i);
              }}
            >
              {i}
            </a>
          </li>
        );
      } else if (i === currentPage - 2 || i === currentPage + 2) {
        pages.push(
          <li key={i}>
            <a href="#">...</a>
          </li>
        );
      }
    }

    // Next button
    pages.push(
      <li key="next">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            if (currentPage < totalPages) handlePageChange(currentPage + 1);
          }}
          className={currentPage === totalPages ? "disabled" : ""}
        >
          <BsChevronDoubleRight className="w-5 h-5" />
        </a>
      </li>
    );

    return pages;
  };

  if (isLoading) {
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
  }

  if (error) {
    return (
      <div className="text-center py-10 text-danger details">
        Failed to load {selectedCategory} listings.
      </div>
    );
  }

  return (
    <>
      <div className="wrapper  details">
        <div className="ltn__utilize-overlay"></div>

        <div
          className="ltn__breadcrumb-area text-left bg-overlay-white-30 bg-image "
          data-bs-bg="img/bg/14.jpg"
        >
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="ltn__breadcrumb-inner">
                  <h1 className="page-title">Property of {selectedCategory}</h1>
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
                      <li>{selectedCategory}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="ltn__product-area ltn__product-gutter mb-100">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="ltn__shop-options">
                  <ul>
                    <li>
                      <div className="ltn__grid-list-tab-menu ">
                        <div className="nav">
                          <a
                            className="active show"
                            data-bs-toggle="tab"
                            href="#liton_product_grid"
                          >
                            <LayoutGrid className="w-5 h-5" />
                          </a>
                          <a data-bs-toggle="tab" href="#liton_product_list">
                            <List className="w-5 h-5" />
                          </a>
                        </div>
                      </div>
                    </li>

                    {/* Car Filters */}
                    {selectedCategory === "CAR" && (
                      <>
                        <li>
                          <div className="short-by text-center">
                            <select
                              className="nice-select"
                              value={carFilters.condition}
                              onChange={(e) =>
                                handleCarFilter("condition", e.target.value)
                              }
                            >
                              <option value="">All Conditions</option>
                              <option value="NEW">New</option>
                              <option value="USED">Used</option>
                              <option value="RECONDITIONED">
                                Reconditioned
                              </option>
                            </select>
                          </div>
                        </li>
                        <li>
                          <div className="short-by text-center">
                            <select
                              className="nice-select"
                              value={carFilters.fuelType}
                              onChange={(e) =>
                                handleCarFilter("fuelType", e.target.value)
                              }
                            >
                              <option value="">All Fuel Types</option>
                              <option value="GASOLINE">Gasoline</option>
                              <option value="DIESEL">Diesel</option>
                              <option value="HYBRID">Hybrid</option>
                              <option value="ELECTRIC">Electric</option>
                            </select>
                          </div>
                        </li>
                        <li>
                          <div className="short-by text-center">
                            <select
                              className="nice-select"
                              value={carFilters.transmission}
                              onChange={(e) =>
                                handleCarFilter("transmission", e.target.value)
                              }
                            >
                              <option value="">All Transmissions</option>
                              <option value="MANUAL">Manual</option>
                              <option value="AUTOMATIC">Automatic</option>
                            </select>
                          </div>
                        </li>
                      </>
                    )}

                    {/* House Filters */}
                    {selectedCategory === "HOUSE" && (
                      <>
                        <li>
                          <div className="short-by text-center">
                            <select
                              className="nice-select"
                              value={houseFilters.houseType}
                              onChange={(e) =>
                                handleHouseFilter("houseType", e.target.value)
                              }
                            >
                              <option value="">All House Types</option>
                              <option value="DETACHED">Detached</option>
                              <option value="TOWNHOUSE">Townhouse</option>
                              <option value="VILLA">Villa</option>
                              <option value="APARTMENT">Apartment</option>
                            </select>
                          </div>
                        </li>
                        <li>
                          <div className="short-by text-center">
                            <select
                              className="nice-select"
                              value={houseFilters.condition}
                              onChange={(e) =>
                                handleHouseFilter("condition", e.target.value)
                              }
                            >
                              <option value="">All Conditions</option>
                              <option value="NEW">New</option>
                              <option value="EXCELLENT">Excellent</option>
                              <option value="GOOD">Good</option>
                              <option value="NEEDS_REPAIR">Needs Repair</option>
                            </select>
                          </div>
                        </li>
                      </>
                    )}

                    {/* Land Filters */}
                    {selectedCategory === "LAND" && (
                      <>
                        <li>
                          <div className="short-by text-center">
                            <select
                              className="nice-select"
                              value={landFilters.landPurpose}
                              onChange={(e) =>
                                handleLandFilter("landPurpose", e.target.value)
                              }
                            >
                              <option value="">All Purposes</option>
                              <option value="AGRICULTURAL">Agricultural</option>
                              <option value="RESIDENTIAL">Residential</option>
                              <option value="COMMERCIAL">Commercial</option>
                              <option value="MIXED_USE">Mixed Use</option>
                            </select>
                          </div>
                        </li>
                        <li>
                          <div className="short-by text-center">
                            <select
                              className="nice-select"
                              value={landFilters.soilType}
                              onChange={(e) =>
                                handleLandFilter("soilType", e.target.value)
                              }
                            >
                              <option value="">All Soil Types</option>
                              <option value="SANDY">Sandy</option>
                              <option value="CLAY">Clay</option>
                              <option value="LOAMY">Loamy</option>
                            </select>
                          </div>
                        </li>
                      </>
                    )}

                    {/* Machine Filters */}
                    {selectedCategory === "MACHINE" && (
                      <li>
                        <div className="short-by text-center">
                          <select
                            className="nice-select"
                            value={machineFilters.condition}
                            onChange={(e) =>
                              handleMachineFilter("condition", e.target.value)
                            }
                          >
                            <option value="">All Conditions</option>
                            <option value="NEW">New</option>
                            <option value="USED">Used</option>
                            <option value="RECONDITIONED">Reconditioned</option>
                          </select>
                        </div>
                      </li>
                    )}

                    <li>
                      <div className="showing-product-number text-left">
                        <span>
                          Showing {(filters.page - 1) * filters.limit + 1} -{" "}
                          {Math.min(
                            filters.page * filters.limit,
                            data?.meta?.total || 0
                          )}{" "}
                          of {data?.meta?.total || 0} results
                        </span>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="tab-content">
                  <div
                    className="tab-pane fade active show"
                    id="liton_product_grid"
                  >
                    <div className="ltn__product-tab-content-inner ltn__product-grid-view">
                      <div className="row">
                        <div className="col-lg-12">
                          <div className="ltn__search-widget mb-30">
                            <form onSubmit={handleSearch}>
                              <input
                                type="text"
                                name="search"
                                placeholder="Search your keyword..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                              />
                              <button type="submit">
                                <i className="fas fa-search"></i>
                              </button>
                            </form>
                          </div>
                        </div>

                        {/* Loading State */}
                        {(isLoading || isPageLoading) && (
                          <div className="col-12 text-center py-5">
                            <div className="advanced-loading">
                              <div className="loader-ring"></div>
                              <div className="loading-text">
                                <h4>Loading Listings...</h4>
                              </div>
                            </div>
                          </div>
                        )}

                        <div className="row">
                          {!isLoading &&
                            !isPageLoading &&
                            !error &&
                            data?.data && (
                              <>
                                {data.data.map((listing) => (
                                  <ListingCard
                                    key={listing.id}
                                    listing={listing}
                                    layout="three"
                                  />
                                ))}
                              </>
                            )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="tab-pane fade" id="liton_product_list">
                    <div className="ltn__product-tab-content-inner ltn__product-list-view">
                      <div className="row">
                        <div className="col-lg-12">
                          <div className="ltn__search-widget mb-30">
                            <form onSubmit={handleSearch}>
                              <input
                                type="text"
                                name="search"
                                placeholder="Search your keyword..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                              />
                              <button type="submit">
                                <i className="fas fa-search"></i>
                              </button>
                            </form>
                          </div>
                        </div>

                        {/* Loading State */}
                        {(isLoading || isPageLoading) && (
                          <div className="col-12 text-center py-5">
                            <div className="advanced-loading">
                              <div className="loader-ring"></div>
                              <div className="loading-text">
                                <h4>Loading Listings...</h4>
                              </div>
                            </div>
                          </div>
                        )}

                        <div className="row">
                          {!isLoading &&
                            !isPageLoading &&
                            !error &&
                            data?.data && (
                              <>
                                {data.data.map((listing) => (
                                  <ListingCard
                                    key={listing.id}
                                    listing={listing}
                                    layout="single"
                                  />
                                ))}
                              </>
                            )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="ltn__pagination-area text-center">
                  <div className="ltn__pagination">
                    <ul>{renderPagination()}</ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .loader-ring {
          width: 60px;
          height: 60px;
          border: 4px solid #f3f3f3;
          border-top: 4px solid #ff5a3c;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin-bottom: 20px;
        }
        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        .disabled {
          opacity: 0.5;
          pointer-events: none;
        }
      `}</style>
    </>
  );
}

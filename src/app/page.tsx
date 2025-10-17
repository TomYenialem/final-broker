"use client";

import React, { useState, useEffect } from "react";
import { usePublicListings, ListingFilters } from "@/hooks/usePublicListings";
import ListingCard from "@/components/ListingCard";
import { FaSpinner } from "react-icons/fa";
import MainServices from "@/components/pages/MainServices/MainService";
import CoreFeatures from "@/components/pages/Features/Features";
import FeaturedListings from "@/components/pages/TopLisitngs/TopListing";
import MainFeatures from "@/components/pages/mainFeatures/Mainfeatures";

export default function Home() {
  const [filters, setFilters] = useState<ListingFilters>({
    page: 1,
    limit: 12,
    status: "ACTIVE", // Only show active listings
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedProvince, setSelectedProvince] = useState("");
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [sortBy, setSortBy] = useState("newest");

  const { data, isLoading, error } = usePublicListings(filters);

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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters((prev) => ({
      ...prev,
      search: searchQuery,
      page: 1,
    }));
  };

  const handleCategoryFilter = (category: string) => {
    setSelectedCategory(category);
    setFilters((prev) => ({
      ...prev,
      category: category || undefined,
      page: 1,
    }));
  };

  const handleProvinceFilter = (province: string) => {
    setSelectedProvince(province);
    setFilters((prev) => ({
      ...prev,
      province: province || undefined,
      page: 1,
    }));
  };

  const handlePriceFilter = () => {
    setFilters((prev) => ({
      ...prev,
      minPrice: priceRange.min ? parseFloat(priceRange.min) : undefined,
      maxPrice: priceRange.max ? parseFloat(priceRange.max) : undefined,
      page: 1,
    }));
  };

  const handleSortChange = (sort: string) => {
    setSortBy(sort);
    setFilters((prev) => ({
      ...prev,
      sort,
      page: 1,
    }));
  };

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({
      ...prev,
      page,
    }));
  };

  const categories = [
    { value: "", label: "All Categories", count: data?.meta.total || 0 },
    { value: "CAR", label: "Cars", count: 0 },
    { value: "HOUSE", label: "Houses", count: 0 },
    { value: "LAND", label: "Land", count: 0 },
    { value: "MACHINE", label: "Machines", count: 0 },
  ];

  const provinces = [
    "Luanda",
    "Benguela",
    "Huambo",
    "Cabinda",
    "Malange",
    "Lubango",
    "Namibe",
    "Soyo",
    "Uíge",
    "Kuito",
  ];

  return (
<div>
     <MainFeatures/>
    <div className="wrapper">
      {/* BREADCRUMB AREA START */}
      <div
        className="ltn__breadcrumb-area text-left bg-overlay-white-30 bg-image"
        data-bs-bg="/img/bg/14.jpg"
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="ltn__breadcrumb-inner">
                <h1 className="page-title">Property Listings</h1>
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
                    <li>Property Listings</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* BREADCRUMB AREA END */}

      {/* PRODUCT DETAILS AREA START */}
      <div className="ltn__product-area ltn__product-gutter">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 order-lg-2 mb-100">
              <div className="ltn__shop-options">
                <ul className="justify-content-start">
                  <li>
                    <div className="ltn__grid-list-tab-menu">
                      <div className="nav">
                        <a
                          className="active show"
                          data-bs-toggle="tab"
                          href="#liton_product_grid"
                        >
                          <i className="fas fa-th-large"></i>
                        </a>
                        <a data-bs-toggle="tab" href="#liton_product_list">
                          <i className="fas fa-list"></i>
                        </a>
                      </div>
                    </div>
                  </li>
                  <li className="d-none">
                    <div className="showing-product-number text-right">
                      <span>
                        Showing{" "}
                        {((filters.page || 1) - 1) * (filters.limit || 12) + 1}–
                        {Math.min(
                          (filters.page || 1) * (filters.limit || 12),
                          data?.meta.total || 0
                        )}{" "}
                        of {data?.meta.total || 0} results
                      </span>
                    </div>
                  </li>
                  <li>
                    <div className="short-by text-center">
                      <select
                        className="nice-select"
                        value={sortBy}
                        onChange={(e) => handleSortChange(e.target.value)}
                      >
                        <option value="newest">Sort by newest</option>
                        <option value="oldest">Sort by oldest</option>
                        <option value="price_asc">
                          Sort by price: low to high
                        </option>
                        <option value="price_desc">
                          Sort by price: high to low
                        </option>
                      </select>
                    </div>
                  </li>
                  <li>
                    <div className="short-by text-center">
                      <select
                        className="nice-select"
                        value={filters.limit}
                        onChange={(e) =>
                          setFilters((prev) => ({
                            ...prev,
                            limit: parseInt(e.target.value),
                            page: 1,
                          }))
                        }
                      >
                        <option value={12}>Per Page: 12</option>
                        <option value={20}>Per Page: 20</option>
                        <option value={30}>Per Page: 30</option>
                        <option value={50}>Per Page: 50</option>
                      </select>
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
                        {/* Search Widget */}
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
                      {isLoading && (
                        <div className="col-12 text-center py-5">
                          <FaSpinner className="spinner" size={40} />
                          <p className="mt-3">Loading listings...</p>
                        </div>
                      )}

                      {/* Error State */}
                      {error && (
                        <div className="col-12 text-center py-5">
                          <p className="text-danger">
                            Failed to load listings. Please try again.
                          </p>
                        </div>
                      )}

                      {/* Listings Grid */}
                      {!isLoading && !error && data?.data && (
                        <>
                          {data.data.map((listing) => (
                            <ListingCard key={listing.id} listing={listing} layout="two"  />
                          ))}
                        </>
                      )}

                      {/* No Results */}
                      {!isLoading &&
                        !error &&
                        data?.data &&
                        data.data.length === 0 && (
                          <div className="col-12 text-center py-5">
                            <p>
                              No listings found. Try adjusting your filters.
                            </p>
                          </div>
                        )}
                    </div>

                    {/* Pagination */}
                    {data?.meta && data.meta.totalPages > 1 && (
                      <div className="row">
                        <div className="col-lg-12">
                          <div className="ltn__pagination-area text-center">
                            <div className="ltn__pagination">
                              <ul>
                                <li>
                                  <a
                                    href="#"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      if (filters.page && filters.page > 1) {
                                        handlePageChange(filters.page - 1);
                                      }
                                    }}
                                    className={
                                      filters.page === 1 ? "disabled" : ""
                                    }
                                  >
                                    <i className="fas fa-angle-double-left"></i>
                                  </a>
                                </li>
                                {Array.from(
                                  { length: data.meta.totalPages },
                                  (_, i) => i + 1
                                ).map((page) => (
                                  <li key={page}>
                                    <a
                                      href="#"
                                      onClick={(e) => {
                                        e.preventDefault();
                                        handlePageChange(page);
                                      }}
                                      className={
                                        filters.page === page ? "active" : ""
                                      }
                                    >
                                      {page}
                                    </a>
                                  </li>
                                ))}
                                <li>
                                  <a
                                    href="#"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      if (
                                        filters.page &&
                                        filters.page < data.meta.totalPages
                                      ) {
                                        handlePageChange(filters.page + 1);
                                      }
                                    }}
                                    className={
                                      filters.page === data.meta.totalPages
                                        ? "disabled"
                                        : ""
                                    }
                                  >
                                    <i className="fas fa-angle-double-right"></i>
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4 mb-100">
              <aside className="sidebar ltn__shop-sidebar">
                <h3 className="mb-10">Advance Information</h3>
                <label className="mb-30">
                  <small>About {data?.meta.total || 0} results</small>
                </label>

                {/* Category Filter */}
                <div className="widget ltn__menu-widget">
                  <h4 className="ltn__widget-title">Property Type</h4>
                  <ul>
                    {categories.map((category) => (
                      <li key={category.value}>
                        <label className="checkbox-item">
                          {category.label}
                          <input
                            type="checkbox"
                            checked={selectedCategory === category.value}
                            onChange={() =>
                              handleCategoryFilter(category.value)
                            }
                          />
                          <span className="checkmark"></span>
                        </label>
                        <span className="categorey-no">{category.count}</span>
                      </li>
                    ))}
                  </ul>
                  <hr />

                  {/* Province Filter */}
                  <h4 className="ltn__widget-title">Location</h4>
                  <ul>
                    <li>
                      <label className="checkbox-item">
                        All Locations
                        <input
                          type="checkbox"
                          checked={selectedProvince === ""}
                          onChange={() => handleProvinceFilter("")}
                        />
                        <span className="checkmark"></span>
                      </label>
                    </li>
                    {provinces.map((province) => (
                      <li key={province}>
                        <label className="checkbox-item">
                          {province}
                          <input
                            type="checkbox"
                            checked={selectedProvince === province}
                            onChange={() => handleProvinceFilter(province)}
                          />
                          <span className="checkmark"></span>
                        </label>
                      </li>
                    ))}
                  </ul>
                  <hr />

                  {/* Price Range Filter */}
                  <div className="widget--- ltn__price-filter-widget">
                    <h4 className="ltn__widget-title ltn__widget-title-border---">
                      Filter by price
                    </h4>
                    <div className="price_filter">
                      <div className="price_slider_amount">
                        <input type="submit" value="Your range:" />
                        <div className="row">
                          <div className="col-6">
                            <input
                              type="text"
                              className="amount"
                              name="minPrice"
                              placeholder="Min Price"
                              value={priceRange.min}
                              onChange={(e) =>
                                setPriceRange((prev) => ({
                                  ...prev,
                                  min: e.target.value,
                                }))
                              }
                            />
                          </div>
                          <div className="col-6">
                            <input
                              type="text"
                              className="amount"
                              name="maxPrice"
                              placeholder="Max Price"
                              value={priceRange.max}
                              onChange={(e) =>
                                setPriceRange((prev) => ({
                                  ...prev,
                                  max: e.target.value,
                                }))
                              }
                            />
                          </div>
                        </div>
                        <button
                          type="button"
                          className="btn theme-btn-1 btn-effect-1"
                          onClick={handlePriceFilter}
                        >
                          Apply Filter
                        </button>
                      </div>
                    </div>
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
      `}</style>
    </div>
    <MainServices/>
    <FeaturedListings/>
    <CoreFeatures/>
</div>
  );
}

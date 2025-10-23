"use client";

import React, { useState, useEffect } from "react";
import { usePublicListings, ListingFilters } from "@/hooks/usePublicListings";
import ListingCard from "@/components/ListingCard";
import { FaSpinner } from "react-icons/fa";
import MainServices from "@/components/pages/MainServices/MainService";

import CoreFeatures from "@/components/pages/Features/Features";
import FeaturedListings from "@/components/pages/TopLisitngs/TopListing";
import MainFeatures from "@/components/pages/mainFeatures/Mainfeatures";


import { apiClient } from "@/lib/authApiClient";
import CarouselWithGallery from "@/components/Carsoul";
import Slider from "@/components/Bg";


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

  // Debounced search - automatically sends request after user stops typing
  useEffect(() => {
    // Set up debounce timer (500ms delay after user stops typing)
    const debounceTimer = setTimeout(() => {
      if (searchQuery !== filters.search) {
        console.log("🔍 Auto-search triggered:", searchQuery);
        setFilters((prev) => ({
          ...prev,
          search: searchQuery || undefined,
          page: 1,
        }));
      }
    }, 500); // 500ms delay

    // Cleanup function - cancels timer if user keeps typing
    return () => {
      clearTimeout(debounceTimer);
    };
  }, [searchQuery]); // Runs every time searchQuery changes

  // Handler functions
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Manual search (when user presses Enter or clicks button)
    console.log("🔍 Manual search submitted:", searchQuery);
    setFilters((prev) => ({
      ...prev,
      search: searchQuery || undefined,
      page: 1,
    }));
  };

  const handleCategoryFilter = (category: string) => {
    console.log("Category filter changed:", category);
    setSelectedCategory(category);
    setFilters((prev) => ({
      ...prev,
      category: category || undefined,
      page: 1,
    }));
  };

  const handleProvinceFilter = (province: string) => {
    console.log("Province filter changed:", province);
    setSelectedProvince(province);
    setFilters((prev) => ({
      ...prev,
      province: province || undefined,
      page: 1,
    }));
  };

  const handlePriceFilter = () => {
    console.log("Price filter applied:", priceRange);
    setFilters((prev) => ({
      ...prev,
      minPrice: priceRange.min ? parseFloat(priceRange.min) : undefined,
      maxPrice: priceRange.max ? parseFloat(priceRange.max) : undefined,
      page: 1,
    }));
  };

  const handleSortChange = (sort: string) => {
    console.log("Sort changed to:", sort);
    setSortBy(sort);
    setFilters((prev) => ({
      ...prev,
      sort,
      page: 1,
    }));
  };

  const handleLimitChange = (limit: number) => {
    console.log("Limit changed to:", limit);
    setFilters((prev) => ({
      ...prev,
      limit,
      page: 1,
    }));
  };

  const handlePageChange = (page: number) => {
    console.log("Page changed to:", page);
    setFilters((prev) => ({
      ...prev,
      page,
    }));
  };

  // Initialize nice-select dropdowns and attach event listeners
  useEffect(() => {
    if (typeof window !== "undefined" && (window as any).$) {
      const $ = (window as any).$;

      // Small delay to ensure DOM is ready
      const timer = setTimeout(() => {
        // Destroy existing nice-select instances to avoid duplicates
        $("select.nice-select").each(function () {
          if ($(this).next(".nice-select").length) {
            $(this).niceSelect("destroy");
          }
        });

        // Re-initialize nice-select on all select elements with nice-select class
        $("select.nice-select").niceSelect();

        // Manually attach change handlers to nice-select options
        // This ensures React state updates when user clicks an option
        $("select[name='sortBy']")
          .off("change")
          .on("change", function () {
            const value = $(this).val() as string;
            handleSortChange(value);
          });

        $("select[name='limit']")
          .off("change")
          .on("change", function () {
            const value = parseInt($(this).val() as string);
            handleLimitChange(value);
          });

        // Update nice-select display when React state changes
        $("select.nice-select").each(function () {
          $(this).niceSelect("update");
        });
      }, 100);

      return () => {
        clearTimeout(timer);
        // Remove event listeners on cleanup
        $("select[name='sortBy']").off("change");
        $("select[name='limit']").off("change");
      };
    }
  }, [data]); // Re-initialize when data changes

  // Log when filters change to verify API calls are triggered
  useEffect(() => {
    console.log("🔄 Filters updated:", filters);
    console.log("📡 API request will be sent with these parameters");
  }, [filters]);

  // Calculate category counts from all listings (not just current page)
  // We need to fetch counts separately for accurate numbers
  const [categoryCounts, setCategoryCounts] = React.useState({
    CAR: 0,
    HOUSE: 0,
    LAND: 0,
    MACHINE: 0,
    total: 0,
  });

  // Fetch category counts (this will be called once on mount)
  useEffect(() => {
    const fetchCategoryCounts = async () => {
      try {
        const counts = { CAR: 0, HOUSE: 0, LAND: 0, MACHINE: 0, total: 0 };

        // Fetch count for each category in parallel
        const categories = ["CAR", "HOUSE", "LAND", "MACHINE"];
        const promises = categories.map(async (cat) => {
          const response = await apiClient.get(
            `/listings/public?category=${cat}&status=ACTIVE&limit=1`
          );
          return { category: cat, count: response.data.meta.total };
        });

        const results = await Promise.all(promises);
        results.forEach(({ category, count }) => {
          counts[category as keyof typeof counts] = count;
          counts.total += count;
        });

        setCategoryCounts(counts);
        console.log("📊 Category counts loaded:", counts);
      } catch (error) {
        console.error("❌ Error fetching category counts:", error);
      }
    };

    fetchCategoryCounts();
  }, []); // Only fetch once on mount

  // Initialize Bootstrap 4 tabs and other interactive components
  useEffect(() => {
    if (typeof window !== "undefined" && (window as any).$) {
      const $ = (window as any).$;

      const timer = setTimeout(() => {
        // Initialize Bootstrap 4 tabs
        const tabElements = $('[data-toggle="tab"]');
        if (tabElements.length > 0) {
          tabElements.tab();
          console.log("✅ Bootstrap 4 tabs initialized");
        }

        // Add click handlers for tab elements to ensure they work
        $('[data-toggle="tab"]').on("shown.bs.tab", function (e: any) {
          console.log("Tab changed to:", e.target.getAttribute("href"));
        });
      }, 100);

      return () => {
        clearTimeout(timer);
        $('[data-toggle="tab"]').off("shown.bs.tab");
      };
    }
  }, []); // Only run once on mount

  const categories = [
    { value: "", label: "All Categories", count: categoryCounts.total },
    { value: "CAR", label: "Cars", count: categoryCounts.CAR },
    { value: "HOUSE", label: "Houses", count: categoryCounts.HOUSE },
    { value: "LAND", label: "Land", count: categoryCounts.LAND },
    { value: "MACHINE", label: "Machines", count: categoryCounts.MACHINE },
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
      {/* <CarouselWithGallery/> */}
    <Slider/>
      <MainFeatures />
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
                            data-toggle="tab"
                            href="#liton_product_grid"
                          >
                            <i className="fas fa-th-large"></i>
                          </a>
                          <a data-toggle="tab" href="#liton_product_list">
                            <i className="fas fa-list"></i>
                          </a>
                        </div>
                      </div>
                    </li>
                    <li className="d-none">
                      <div className="showing-product-number text-right">
                        <span>
                          Showing{" "}
                          {((filters.page || 1) - 1) * (filters.limit || 12) +
                            1}
                          –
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
                          name="sortBy"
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
                          name="limit"
                          className="nice-select"
                          value={filters.limit}
                          onChange={(e) =>
                            handleLimitChange(parseInt(e.target.value))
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
                              <div style={{ position: "relative" }}>
                                <input
                                  type="text"
                                  name="search"
                                  placeholder="Search your keyword... (auto-search enabled)"
                                  value={searchQuery}
                                  onChange={(e) =>
                                    setSearchQuery(e.target.value)
                                  }
                                  style={{
                                    paddingRight: searchQuery ? "80px" : "50px",
                                  }}
                                />
                                {searchQuery && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      console.log("🔍 Search cleared");
                                      setSearchQuery("");
                                    }}
                                    style={{
                                      position: "absolute",
                                      right: "50px",
                                      top: "50%",
                                      transform: "translateY(-50%)",
                                      background: "transparent",
                                      border: "none",
                                      cursor: "pointer",
                                      padding: "5px 10px",
                                      color: "#999",
                                      fontSize: "18px",
                                    }}
                                    title="Clear search"
                                  >
                                    <i className="fas fa-times"></i>
                                  </button>
                                )}
                                <button
                                  type="submit"
                                  style={{
                                    position: "absolute",
                                    right: "0",
                                    top: "0",
                                    height: "100%",
                                    border: "none",
                                    background: "#ff5a3c",
                                    color: "white",
                                    padding: "0 20px",
                                    cursor: "pointer",
                                  }}
                                >
                                  <i className="fas fa-search"></i>
                                </button>
                              </div>
                            </form>
                            {searchQuery && (
                              <small
                                style={{
                                  color: "#666",
                                  marginTop: "5px",
                                  display: "block",
                                }}
                              >
                                <i className="fas fa-info-circle"></i> Searching
                                for "{searchQuery}"...
                              </small>
                            )}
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
                              <ListingCard
                                key={listing.id}
                                listing={listing}
                                layout="two"
                              />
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
          /* Ensure original select is hidden when nice-select is active */
          :global(select.nice-select) {
            display: none !important;
          }
          /* Show select when nice-select wrapper exists */
          :global(select.nice-select + .nice-select) {
            display: block !important;
          }
          /* Ensure nice-select is properly styled */
          :global(.nice-select) {
            min-width: 180px;
          }
          :global(.ltn__shop-options .short-by .nice-select) {
            border: 1px solid #e0e0e0;
            border-radius: 0;
            height: 45px;
            line-height: 43px;
          }
        `}</style>
      </div>
      <MainServices />
      {/* <FeaturedListings/> */}
      <CoreFeatures/>
      
    </div>


  );
}

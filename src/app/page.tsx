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
import AboutUs from "@/components/pages/About/About";
import Service from "@/components/pages/MainServices/MainService";
import ContactPage from "@/components/pages/Contact/Contact";

export default function Home() {
  const [filters, setFilters] = useState<ListingFilters>({
    page: 1,
    limit: 12,
    status: "ACTIVE", // Only show active listings
    sort: "newest", // Default sort by newest
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedProvince, setSelectedProvince] = useState("");
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [sortBy, setSortBy] = useState("newest");
  const [isPageLoading, setIsPageLoading] = useState(false);

  const scrollToListingsTop = () => {
    const listingsSection = document.querySelector(".ltn__product-area");
    if (listingsSection) {
      const offsetTop =
        listingsSection.getBoundingClientRect().top + window.pageYOffset - 100;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };
  // Dynamic filters based on category
  const [carFilters, setCarFilters] = useState({
    carType: "",
    transmission: "",
    fuelType: "",
    condition: "",
  });

  const [houseFilters, setHouseFilters] = useState({
    houseType: "",
    bedrooms: "",
    bathrooms: "",
    furnished: "",
  });

  const [landFilters, setLandFilters] = useState({
    landType: "",
    area: "",
    zoning: "",
  });

  const [machineFilters, setMachineFilters] = useState({
    machineType: "",
    condition: "",
    power: "",
  });

  const { data, isLoading, error } = usePublicListings(filters);

  // Debounced search - automatically sends request after user stops typing
  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      if (searchQuery !== filters.search) {
        console.log("🔍 Auto-search triggered:", searchQuery);
        setFilters((prev) => ({
          ...prev,
          search: searchQuery || undefined,
          page: 1,
        }));
      }
    }, 500);

    return () => {
      clearTimeout(debounceTimer);
    };
  }, [searchQuery]);

  // Handler functions
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("🔍 Manual search submitted:", searchQuery);
    setFilters((prev) => ({
      ...prev,
      search: searchQuery || undefined,
      page: 1,
    }));
    scrollToListingsTop();
  };

  const handleCategoryFilter = (category: string) => {
    setSelectedCategory(category);
    setFilters((prev) => ({
      ...prev,
      category: category || undefined,
      page: 1,
    }));
    scrollToListingsTop();
  };

  const handleProvinceFilter = (province: string) => {
    console.log("Province filter changed:", province);
    setSelectedProvince(province);
    setFilters((prev) => ({
      ...prev,
      province: province || undefined,
      page: 1,
    }));
    scrollToListingsTop();
  };

  const handlePriceFilter = () => {
    console.log("Price filter applied:", priceRange);
    setFilters((prev) => ({
      ...prev,
      minPrice: priceRange.min ? parseFloat(priceRange.min) : undefined,
      maxPrice: priceRange.max ? parseFloat(priceRange.max) : undefined,
      page: 1,
    }));
    scrollToListingsTop();
  };

  const handleSortChange = (sort: string) => {
    console.log("Sort changed to:", sort);
    setSortBy(sort);
    setFilters((prev) => ({
      ...prev,
      sort,
      page: 1,
    }));
    scrollToListingsTop();
  };

  const handleLimitChange = (limit: number) => {
    console.log("Limit changed to:", limit);
    setFilters((prev) => ({
      ...prev,
      limit,
      page: 1,
    }));
    scrollToListingsTop();
  };

  const handlePageChange = (page: number) => {
    console.log("Page changed to:", page);
    setFilters((prev) => ({
      ...prev,
      page,
    }));
    scrollToListingsTop();
  };

  // Dynamic filter handlers
  const handleCarFilter = (filterType: string, value: string) => {
    setCarFilters((prev) => ({ ...prev, [filterType]: value }));
    setFilters((prev) => ({
      ...prev,
      [`car_${filterType}`]: value || undefined,
      page: 1,
    }));
    scrollToListingsTop();
  };

  const handleHouseFilter = (filterType: string, value: string) => {
    setHouseFilters((prev) => ({ ...prev, [filterType]: value }));
    setFilters((prev) => ({
      ...prev,
      [`house_${filterType}`]: value || undefined,
      page: 1,
    }));
    scrollToListingsTop();
  };

  const handleLandFilter = (filterType: string, value: string) => {
    setLandFilters((prev) => ({ ...prev, [filterType]: value }));
    setFilters((prev) => ({
      ...prev,
      [`land_${filterType}`]: value || undefined,
      page: 1,
    }));
    scrollToListingsTop();
  };

  const handleMachineFilter = (filterType: string, value: string) => {
    setMachineFilters((prev) => ({ ...prev, [filterType]: value }));
    setFilters((prev) => ({
      ...prev,
      [`machine_${filterType}`]: value || undefined,
      page: 1,
    }));
    scrollToListingsTop();
  };

  // Initialize nice-select dropdowns and attach event listeners
  useEffect(() => {
    if (typeof window !== "undefined" && (window as any).$) {
      const $ = (window as any).$;

      const timer = setTimeout(() => {
        $("select.nice-select").each(function (this: HTMLElement) {
          if ($(this).next(".nice-select").length) {
            $(this).niceSelect("destroy");
          }
        });

        $("select.nice-select").niceSelect();

        $("select[name='sortBy']")
          .off("change")
          .on("change", function (this: HTMLSelectElement) {
            const value = $(this).val() as string;
            handleSortChange(value);
          });

        $("select[name='limit']")
          .off("change")
          .on("change", function (this: HTMLSelectElement) {
            const value = parseInt($(this).val() as string);
            handleLimitChange(value);
          });

        $("select.nice-select").each(function (this: HTMLElement) {
          $(this).niceSelect("update");
        });
      }, 100);

      return () => {
        clearTimeout(timer);
        $("select[name='sortBy']").off("change");
        $("select[name='limit']").off("change");
      };
    }
  }, [data]);

  // Log when filters change to verify API calls are triggered
  useEffect(() => {
    console.log("🔄 Filters updated:", filters);
    console.log("📡 API request will be sent with these parameters");
  }, [filters]);

  // Calculate category counts from all listings (not just current page)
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
  }, []);

  // Initialize Bootstrap 4 tabs and other interactive components
  useEffect(() => {
    if (typeof window !== "undefined" && (window as any).$) {
      const $ = (window as any).$;

      const timer = setTimeout(() => {
        const tabElements = $('[data-toggle="tab"]');
        if (tabElements.length > 0) {
          tabElements.tab();
          console.log("✅ Bootstrap 4 tabs initialized");
        }

        $('[data-toggle="tab"]').on("shown.bs.tab", function (e: any) {
          console.log("Tab changed to:", e.target.getAttribute("href"));
        });
      }, 100);

      return () => {
        clearTimeout(timer);
        $('[data-toggle="tab"]').off("shown.bs.tab");
      };
    }
  }, []);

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

  // Filter options data
  const carTypes = [
    "Sedan",
    "SUV",
    "Hatchback",
    "Coupe",
    "Convertible",
    "Truck",
    "Van",
  ];
  const transmissions = ["Manual", "Automatic"];
  const fuelTypes = ["Gasoline", "Diesel", "Electric", "Hybrid"];
  const conditions = ["New", "Excellent", "Good", "Needs Repair"];

  const houseTypes = ["Apartment", "Villa", "Townhouse", "Studio", "Duplex"];
  const bedrooms = ["1", "2", "3", "4", "5+"];
  const bathrooms = ["1", "2", "3", "4+"];
  const furnishedOptions = ["Furnished", "Unfurnished", "Partially Furnished"];

  const landTypes = ["Residential", "Commercial", "Agricultural", "Industrial"];
  const landAreas = ["< 500 m²", "500-1000 m²", "1000-5000 m²", "> 5000 m²"];
  const zoningTypes = [
    "Residential",
    "Commercial",
    "Mixed Use",
    "Agricultural",
  ];

  const machineTypes = [
    "Construction",
    "Agricultural",
    "Industrial",
    "Transportation",
  ];
  const machineConditions = ["New", "Used", "Refurbished"];
  const powerOptions = ["< 50 HP", "50-100 HP", "100-200 HP", "> 200 HP"];

  // Render dynamic filters based on selected category
  const renderDynamicFilters = () => {
    switch (selectedCategory) {
      case "CAR":
        return (
          <div className="dynamic-filters">
            <h4 className="ltn__widget-title">Car Specifications</h4>

            {/* Car Type */}
            <div className="filter-group">
              <h5>Car Type</h5>
              <ul>
                {carTypes.map((type) => (
                  <li key={type}>
                    <label className="checkbox-item">
                      {type}
                      <input
                        type="checkbox"
                        checked={carFilters.carType === type}
                        onChange={() =>
                          handleCarFilter(
                            "carType",
                            carFilters.carType === type ? "" : type
                          )
                        }
                      />
                      <span className="checkmark"></span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            {/* Transmission */}
            <div className="filter-group">
              <h5>Transmission</h5>
              <ul>
                {transmissions.map((trans) => (
                  <li key={trans}>
                    <label className="checkbox-item">
                      {trans}
                      <input
                        type="checkbox"
                        checked={carFilters.transmission === trans}
                        onChange={() =>
                          handleCarFilter(
                            "transmission",
                            carFilters.transmission === trans ? "" : trans
                          )
                        }
                      />
                      <span className="checkmark"></span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            {/* Fuel Type */}
            <div className="filter-group">
              <h5>Fuel Type</h5>
              <ul>
                {fuelTypes.map((fuel) => (
                  <li key={fuel}>
                    <label className="checkbox-item">
                      {fuel}
                      <input
                        type="checkbox"
                        checked={carFilters.fuelType === fuel}
                        onChange={() =>
                          handleCarFilter(
                            "fuelType",
                            carFilters.fuelType === fuel ? "" : fuel
                          )
                        }
                      />
                      <span className="checkmark"></span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            {/* Condition */}
            <div className="filter-group">
              <h5>Condition</h5>
              <ul>
                {conditions.map((condition) => (
                  <li key={condition}>
                    <label className="checkbox-item">
                      {condition}
                      <input
                        type="checkbox"
                        checked={carFilters.condition === condition}
                        onChange={() =>
                          handleCarFilter(
                            "condition",
                            carFilters.condition === condition ? "" : condition
                          )
                        }
                      />
                      <span className="checkmark"></span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );

      case "HOUSE":
        return (
          <div className="dynamic-filters">
            <h4 className="ltn__widget-title">House Specifications</h4>

            {/* House Type */}
            <div className="filter-group">
              <h5>House Type</h5>
              <ul>
                {houseTypes.map((type) => (
                  <li key={type}>
                    <label className="checkbox-item">
                      {type}
                      <input
                        type="checkbox"
                        checked={houseFilters.houseType === type}
                        onChange={() =>
                          handleHouseFilter(
                            "houseType",
                            houseFilters.houseType === type ? "" : type
                          )
                        }
                      />
                      <span className="checkmark"></span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bedrooms */}
            <div className="filter-group">
              <h5>Bedrooms</h5>
              <ul>
                {bedrooms.map((bed) => (
                  <li key={bed}>
                    <label className="checkbox-item">
                      {bed}{" "}
                      {bed === "5+"
                        ? "Bedrooms"
                        : "Bedroom" + (bed !== "1" ? "s" : "")}
                      <input
                        type="checkbox"
                        checked={houseFilters.bedrooms === bed}
                        onChange={() =>
                          handleHouseFilter(
                            "bedrooms",
                            houseFilters.bedrooms === bed ? "" : bed
                          )
                        }
                      />
                      <span className="checkmark"></span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bathrooms */}
            <div className="filter-group">
              <h5>Bathrooms</h5>
              <ul>
                {bathrooms.map((bath) => (
                  <li key={bath}>
                    <label className="checkbox-item">
                      {bath}{" "}
                      {bath === "4+"
                        ? "Bathrooms"
                        : "Bathroom" + (bath !== "1" ? "s" : "")}
                      <input
                        type="checkbox"
                        checked={houseFilters.bathrooms === bath}
                        onChange={() =>
                          handleHouseFilter(
                            "bathrooms",
                            houseFilters.bathrooms === bath ? "" : bath
                          )
                        }
                      />
                      <span className="checkmark"></span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            {/* Furnished */}
            <div className="filter-group">
              <h5>Furnishing</h5>
              <ul>
                {furnishedOptions.map((furnished) => (
                  <li key={furnished}>
                    <label className="checkbox-item">
                      {furnished}
                      <input
                        type="checkbox"
                        checked={houseFilters.furnished === furnished}
                        onChange={() =>
                          handleHouseFilter(
                            "furnished",
                            houseFilters.furnished === furnished
                              ? ""
                              : furnished
                          )
                        }
                      />
                      <span className="checkmark"></span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );

      case "LAND":
        return (
          <div className="dynamic-filters">
            <h4 className="ltn__widget-title">Land Specifications</h4>

            {/* Land Type */}
            <div className="filter-group">
              <h5>Land Type</h5>
              <ul>
                {landTypes.map((type) => (
                  <li key={type}>
                    <label className="checkbox-item">
                      {type}
                      <input
                        type="checkbox"
                        checked={landFilters.landType === type}
                        onChange={() =>
                          handleLandFilter(
                            "landType",
                            landFilters.landType === type ? "" : type
                          )
                        }
                      />
                      <span className="checkmark"></span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            {/* Area */}
            <div className="filter-group">
              <h5>Area</h5>
              <ul>
                {landAreas.map((area) => (
                  <li key={area}>
                    <label className="checkbox-item">
                      {area}
                      <input
                        type="checkbox"
                        checked={landFilters.area === area}
                        onChange={() =>
                          handleLandFilter(
                            "area",
                            landFilters.area === area ? "" : area
                          )
                        }
                      />
                      <span className="checkmark"></span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            {/* Zoning */}
            <div className="filter-group">
              <h5>Zoning</h5>
              <ul>
                {zoningTypes.map((zoning) => (
                  <li key={zoning}>
                    <label className="checkbox-item">
                      {zoning}
                      <input
                        type="checkbox"
                        checked={landFilters.zoning === zoning}
                        onChange={() =>
                          handleLandFilter(
                            "zoning",
                            landFilters.zoning === zoning ? "" : zoning
                          )
                        }
                      />
                      <span className="checkmark"></span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );

      case "MACHINE":
        return (
          <div className="dynamic-filters">
            <h4 className="ltn__widget-title">Machine Specifications</h4>

            {/* Machine Type */}
            <div className="filter-group">
              <h5>Machine Type</h5>
              <ul>
                {machineTypes.map((type) => (
                  <li key={type}>
                    <label className="checkbox-item">
                      {type}
                      <input
                        type="checkbox"
                        checked={machineFilters.machineType === type}
                        onChange={() =>
                          handleMachineFilter(
                            "machineType",
                            machineFilters.machineType === type ? "" : type
                          )
                        }
                      />
                      <span className="checkmark"></span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            {/* Condition */}
            <div className="filter-group">
              <h5>Condition</h5>
              <ul>
                {machineConditions.map((condition) => (
                  <li key={condition}>
                    <label className="checkbox-item">
                      {condition}
                      <input
                        type="checkbox"
                        checked={machineFilters.condition === condition}
                        onChange={() =>
                          handleMachineFilter(
                            "condition",
                            machineFilters.condition === condition
                              ? ""
                              : condition
                          )
                        }
                      />
                      <span className="checkmark"></span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            {/* Power */}
            <div className="filter-group">
              <h5>Power</h5>
              <ul>
                {powerOptions.map((power) => (
                  <li key={power}>
                    <label className="checkbox-item">
                      {power}
                      <input
                        type="checkbox"
                        checked={machineFilters.power === power}
                        onChange={() =>
                          handleMachineFilter(
                            "power",
                            machineFilters.power === power ? "" : power
                          )
                        }
                      />
                      <span className="checkmark"></span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div>
      <Slider />

      <AboutUs />
      <MainFeatures />
      <section id="prodcut">
        <div className="wrapper">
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
                                      paddingRight: searchQuery
                                        ? "80px"
                                        : "50px",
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
                                  <i className="fas fa-info-circle"></i>{" "}
                                  Searching for "{searchQuery}"...
                                </small>
                              )}
                            </div>
                          </div>

                          {/* Loading State */}
                          {/* Update loading state check */}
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

                          {/* Error State */}
                          {error && (
                            <div className="col-12 text-center py-5">
                              <p className="text-danger">
                                Failed to load listings. Please try again.
                              </p>
                            </div>
                          )}

                          {/* Listings Grid */}
                          {!isLoading &&
                            !isPageLoading &&
                            !error &&
                            data?.data && (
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
                            !isPageLoading &&
                            !error &&
                            data?.data &&
                            data.data.length === 0 && (
                              <div className="col-12">
                                <div className="no-listings-simple text-center py-5">
                                  <div className="no-listings-icon mb-3">
                                    <i className="fas fa-search"></i>
                                  </div>
                                  <h4 className="no-listings-title mb-2">
                                    No Listings Found
                                  </h4>
                                  <p className="no-listings-text mb-3">
                                    Try adjusting your filters or search terms.
                                  </p>
                                  <div className="no-listings-actions">
                                    <button
                                      className="btn btn-sm theme-btn-1 me-2"
                                      onClick={() => {
                                        setSearchQuery("");
                                        setSelectedCategory("");
                                        setSelectedProvince("");
                                        setPriceRange({ min: "", max: "" });
                                        setSortBy("newest");
                                        setFilters({
                                          page: 1,
                                          limit: 12,
                                          status: "ACTIVE",
                                          sort: "newest",
                                        });
                                      }}
                                    >
                                      Reset Filters
                                    </button>
                                    <button
                                      className="btn btn-sm theme-btn-2"
                                      onClick={() =>
                                        (
                                          document.querySelector(
                                            ".ltn__search-widget input"
                                          ) as HTMLElement
                                        )?.focus()
                                      }
                                    >
                                      New Search
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )}
                        </div>

                        {/* Pagination */}
                        {!isPageLoading &&
                          data?.meta &&
                          data.meta.totalPages > 1 && (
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
                                            if (
                                              filters.page &&
                                              filters.page > 1
                                            ) {
                                              handlePageChange(
                                                filters.page - 1
                                              );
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
                                              filters.page === page
                                                ? "active"
                                                : ""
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
                                              filters.page <
                                                data.meta.totalPages
                                            ) {
                                              handlePageChange(
                                                filters.page + 1
                                              );
                                            }
                                          }}
                                          className={
                                            filters.page ===
                                            data.meta.totalPages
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
                            <span className="categorey-no">
                              {category.count}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <hr />

                      {/* Dynamic Filters based on Category */}
                      {renderDynamicFilters()}

                      {/* Province Filter */}
                      <h4 className="ltn__widget-title">Location</h4>
                      <div className="dropdown-container">
                        <div className="dropdown-header">
                          <label className="checkbox-item">
                            All Locations
                            <input
                              type="checkbox"
                              checked={selectedProvince === ""}
                              onChange={() => handleProvinceFilter("")}
                            />
                            <span className="checkmark"></span>
                          </label>
                          <span className="dropdown-icon">▼</span>
                        </div>

                        <div className="dropdown-content">
                          <ul className="p-4">
                            {provinces.map((province) => (
                              <li key={province}>
                                <label className="checkbox-item">
                                  {province}
                                  <input
                                    type="checkbox"
                                    checked={selectedProvince === province}
                                    onChange={() =>
                                      handleProvinceFilter(province)
                                    }
                                  />
                                  <span className="checkmark"></span>
                                </label>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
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
            /* Dynamic filters styling */
            .dynamic-filters {
              margin: 20px 0;
            }
            .filter-group {
              margin-bottom: 20px;
            }
            .filter-group h5 {
              font-size: 16px;
              font-weight: 600;
              margin-bottom: 10px;
              color: #333;
            }
            .filter-group ul {
              list-style: none;
              padding: 0;
              margin: 0;
            }
            .filter-group li {
              margin-bottom: 8px;
            }
          `}</style>
        </div>
      </section>

      <MainServices />
      <CoreFeatures />

      <ContactPage />
    </div>
  );
}

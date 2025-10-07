"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const ShopLeftSidebar: React.FC = () => {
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

  return (
    <div className="wrapper">
      {/* HEADER AREA START */}
 
      {/* HEADER AREA END */}

      {/* BREADCRUMB AREA START */}
      <div
        className="ltn__breadcrumb-area text-left bg-overlay-white-30 bg-image"
        data-bs-bg="/img/bg/14.jpg"
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="ltn__breadcrumb-inner">
                <h1 className="page-title">Property Left sidebar</h1>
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
                    <li>Property Left sidebar</li>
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
                      <span>Showing 1–12 of 18 results</span>
                    </div>
                  </li>
                  <li>
                    <div className="short-by text-center">
                      <select className="nice-select">
                        <option>Default Sorting</option>
                        <option>Sort by popularity</option>
                        <option>Sort by new arrivals</option>
                        <option>Sort by price: low to high</option>
                        <option>Sort by price: high to low</option>
                      </select>
                    </div>
                  </li>
                  <li>
                    <div className="short-by text-center">
                      <select className="nice-select">
                        <option>Per Page: 12</option>
                        <option>Per Page: 20</option>
                        <option>Per Page: 30</option>
                        <option>Per Page: 50</option>
                        <option>Per Page: 100</option>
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
                          <form action="#">
                            <input
                              type="text"
                              name="search"
                              placeholder="Search your keyword..."
                            />
                            <button type="submit">
                              <i className="fas fa-search"></i>
                            </button>
                          </form>
                        </div>
                      </div>
                      {/* Product Items */}
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                        <div key={item} className="col-xl-6 col-sm-6 col-12">
                          <div className="ltn__product-item ltn__product-item-4 ltn__product-item-5 text-center---">
                            <div className="product-img">
                              <Link href="/product-details">
                                <Image
                                  src={`/img/product-3/${item}.jpg`}
                                  alt="#"
                                  width={300}
                                  height={200}
                                />
                              </Link>
                              <div className="real-estate-agent">
                                <div className="agent-img">
                                  <Link href="/team-details">
                                    <Image
                                      src="/img/blog/author.jpg"
                                      alt="#"
                                      width={40}
                                      height={40}
                                    />
                                  </Link>
                                </div>
                              </div>
                            </div>
                            <div className="product-info">
                              <div className="product-badge">
                                <ul>
                                  <li className="sale-badg">
                                    {item % 2 === 0 ? "For Sale" : "For Rent"}
                                  </li>
                                </ul>
                              </div>
                              <h2 className="product-title">
                                <Link href="/product-details">
                                  New Apartment Nice View
                                </Link>
                              </h2>
                              <div className="product-img-location">
                                <ul>
                                  <li>
                                    <Link href="/locations">
                                      <i className="flaticon-pin"></i> Belmont
                                      Gardens, Chicago
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                              <ul className="ltn__list-item-2--- ltn__list-item-2-before--- ltn__plot-brief">
                                <li>
                                  <span>3 </span>Bed
                                </li>
                                <li>
                                  <span>2 </span>Bath
                                </li>
                                <li>
                                  <span>3450 </span>Square Ft
                                </li>
                              </ul>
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
                                    <Link
                                      href="/product-details"
                                      title="Product Details"
                                    >
                                      <i className="flaticon-add"></i>
                                    </Link>
                                  </li>
                                </ul>
                              </div>
                            </div>
                            <div className="product-info-bottom">
                              <div className="product-price">
                                <span>
                                  $34,900<label>/Month</label>
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 mb-100">
              <aside className="sidebar ltn__shop-sidebar">
                <h3 className="mb-10">Advance Information</h3>
                <label className="mb-30">
                  <small>About 9,620 results (0.62 seconds)</small>
                </label>

                {/* Property Type Widget */}
                <div className="widget ltn__menu-widget">
                  <h4 className="ltn__widget-title">Property Type</h4>
                  <ul>
                    <li>
                      <label className="checkbox-item">
                        House
                        <input type="checkbox" defaultChecked />
                        <span className="checkmark"></span>
                      </label>
                      <span className="categorey-no">3,924</span>
                    </li>
                    <li>
                      <label className="checkbox-item">
                        Single Family
                        <input type="checkbox" />
                        <span className="checkmark"></span>
                      </label>
                      <span className="categorey-no">3,610</span>
                    </li>
                    <li>
                      <label className="checkbox-item">
                        Apartment
                        <input type="checkbox" />
                        <span className="checkmark"></span>
                      </label>
                      <span className="categorey-no">2,912</span>
                    </li>
                    <li>
                      <label className="checkbox-item">
                        Office Villa
                        <input type="checkbox" />
                        <span className="checkmark"></span>
                      </label>
                      <span className="categorey-no">2,687</span>
                    </li>
                    <li>
                      <label className="checkbox-item">
                        Luxary Home
                        <input type="checkbox" />
                        <span className="checkmark"></span>
                      </label>
                      <span className="categorey-no">1,853</span>
                    </li>
                    <li>
                      <label className="checkbox-item">
                        Studio
                        <input type="checkbox" />
                        <span className="checkmark"></span>
                      </label>
                      <span className="categorey-no">893</span>
                    </li>
                  </ul>
                  <hr />

                  {/* Amenities Widget */}
                  <h4 className="ltn__widget-title">Amenities</h4>
                  <ul>
                    <li>
                      <label className="checkbox-item">
                        Dishwasher
                        <input type="checkbox" defaultChecked />
                        <span className="checkmark"></span>
                      </label>
                      <span className="categorey-no">3,924</span>
                    </li>
                    <li>
                      <label className="checkbox-item">
                        Floor Coverings
                        <input type="checkbox" />
                        <span className="checkmark"></span>
                      </label>
                      <span className="categorey-no">3,610</span>
                    </li>
                    <li>
                      <label className="checkbox-item">
                        Internet
                        <input type="checkbox" />
                        <span className="checkmark"></span>
                      </label>
                      <span className="categorey-no">2,912</span>
                    </li>
                    <li>
                      <label className="checkbox-item">
                        Build Wardrobes
                        <input type="checkbox" />
                        <span className="checkmark"></span>
                      </label>
                      <span className="categorey-no">2,687</span>
                    </li>
                    <li>
                      <label className="checkbox-item">
                        Supermarket
                        <input type="checkbox" />
                        <span className="checkmark"></span>
                      </label>
                      <span className="categorey-no">1,853</span>
                    </li>
                    <li>
                      <label className="checkbox-item">
                        Kids Zone
                        <input type="checkbox" />
                        <span className="checkmark"></span>
                      </label>
                      <span className="categorey-no">893</span>
                    </li>
                  </ul>
                  <hr />

                  {/* Price Range Widget */}
                  <h4 className="ltn__widget-title">Price Renge</h4>
                  <ul>
                    <li>
                      <label className="checkbox-item">
                        Low Budget
                        <input type="checkbox" />
                        <span className="checkmark"></span>
                      </label>
                      <span className="categorey-no">$5,000 - $10,000</span>
                    </li>
                    <li>
                      <label className="checkbox-item">
                        Medium
                        <input type="checkbox" defaultChecked />
                        <span className="checkmark"></span>
                      </label>
                      <span className="categorey-no">$10,000 - $30,000</span>
                    </li>
                    <li>
                      <label className="checkbox-item">
                        High Budget
                        <input type="checkbox" />
                        <span className="checkmark"></span>
                      </label>
                      <span className="categorey-no">$30,000 Up</span>
                    </li>
                  </ul>
                  <hr />

                  {/* Price Filter Widget */}
                  <div className="widget--- ltn__price-filter-widget">
                    <h4 className="ltn__widget-title ltn__widget-title-border---">
                      Filter by price
                    </h4>
                    <div className="price_filter">
                      <div className="price_slider_amount">
                        <input type="submit" value="Your range:" />
                        <input
                          type="text"
                          className="amount"
                          name="price"
                          placeholder="Add Your Price"
                        />
                      </div>
                      <div className="slider-range"></div>
                    </div>
                  </div>
                  <hr />

                  {/* Bed/Bath Widget */}
                  <h4 className="ltn__widget-title">Bed/bath</h4>
                  <ul>
                    <li>
                      <label className="checkbox-item">
                        Single
                        <input type="checkbox" defaultChecked />
                        <span className="checkmark"></span>
                      </label>
                      <span className="categorey-no">3,924</span>
                    </li>
                    <li>
                      <label className="checkbox-item">
                        Double
                        <input type="checkbox" />
                        <span className="checkmark"></span>
                      </label>
                      <span className="categorey-no">3,610</span>
                    </li>
                    <li>
                      <label className="checkbox-item">
                        Up To 3
                        <input type="checkbox" />
                        <span className="checkmark"></span>
                      </label>
                      <span className="categorey-no">2,912</span>
                    </li>
                    <li>
                      <label className="checkbox-item">
                        Up To 5
                        <input type="checkbox" />
                        <span className="checkmark"></span>
                      </label>
                      <span className="categorey-no">2,687</span>
                    </li>
                  </ul>
                  <hr />

                  {/* Category Widget */}
                  <h4 className="ltn__widget-title">Catagory</h4>
                  <ul>
                    <li>
                      <label className="checkbox-item">
                        Buying
                        <input type="checkbox" defaultChecked />
                        <span className="checkmark"></span>
                      </label>
                      <span className="categorey-no">3,924</span>
                    </li>
                    <li>
                      <label className="checkbox-item">
                        Renting
                        <input type="checkbox" />
                        <span className="checkmark"></span>
                      </label>
                      <span className="categorey-no">3,610</span>
                    </li>
                    <li>
                      <label className="checkbox-item">
                        Selling
                        <input type="checkbox" />
                        <span className="checkmark"></span>
                      </label>
                      <span className="categorey-no">2,912</span>
                    </li>
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
      {/* PRODUCT DETAILS AREA END */}

     
    </div>
  );
};

export default ShopLeftSidebar;

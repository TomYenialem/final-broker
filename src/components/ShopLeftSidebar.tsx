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
      <header className="ltn__header-area ltn__header-5 ltn__header-transparent--- gradient-color-4---">
        {/* Header Top Area */}
        <div className="ltn__header-top-area section-bg-6 top-area-color-white---">
          <div className="container">
            <div className="row">
              <div className="col-md-7">
                <div className="ltn__top-bar-menu">
                  <ul>
                    <li>
                      <a href="mailto:info@webmail.com?Subject=Flower%20greetings%20to%20you">
                        <i className="icon-mail"></i> info@webmail.com
                      </a>
                    </li>
                    <li>
                      <Link href="/locations">
                        <i className="icon-placeholder"></i> 15/A, Nest Tower,
                        NYC
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-md-5">
                <div className="top-bar-right text-end">
                  <div className="ltn__top-bar-menu">
                    <ul>
                      <li className="d-none">
                        {/* Language Menu */}
                        <div className="ltn__drop-menu ltn__currency-menu ltn__language-menu">
                          <ul>
                            <li>
                              <a href="#" className="dropdown-toggle">
                                <span className="active-currency">English</span>
                              </a>
                              <ul>
                                <li>
                                  <a href="#">Arabic</a>
                                </li>
                                <li>
                                  <a href="#">Bengali</a>
                                </li>
                                <li>
                                  <a href="#">Chinese</a>
                                </li>
                                <li>
                                  <a href="#">English</a>
                                </li>
                                <li>
                                  <a href="#">French</a>
                                </li>
                                <li>
                                  <a href="#">Hindi</a>
                                </li>
                              </ul>
                            </li>
                          </ul>
                        </div>
                      </li>
                      <li>
                        {/* Social Media */}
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
                              <a href="#" title="Instagram">
                                <i className="fab fa-instagram"></i>
                              </a>
                            </li>
                            <li>
                              <a href="#" title="Dribbble">
                                <i className="fab fa-dribbble"></i>
                              </a>
                            </li>
                          </ul>
                        </div>
                      </li>
                      <li>
                        {/* Header Top Button */}
                        <div className="header-top-btn">
                          <Link href="/add-listing">Add Listing</Link>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Header Middle Area */}
        <div className="ltn__header-middle-area ltn__header-sticky ltn__sticky-bg-white">
          <div className="container">
            <div className="row">
              <div className="col">
                <div className="site-logo-wrap">
                  <div className="site-logo">
                    <Link href="/">
                      <Image
                        src="/img/logo.png"
                        alt="Logo"
                        width={120}
                        height={40}
                      />
                    </Link>
                  </div>
                  <div className="get-support clearfix d-none">
                    <div className="get-support-icon">
                      <i className="icon-call"></i>
                    </div>
                    <div className="get-support-info">
                      <h6>Get Support</h6>
                      <h4>
                        <a href="tel:+123456789">123-456-789-10</a>
                      </h4>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col header-menu-column">
                <div className="header-menu d-none d-xl-block">
                  <nav>
                    <div className="ltn__main-menu">
                      <ul>
                        <li className="menu-icon">
                          <a href="#">Home</a>
                          <ul className="sub-menu menu-pages-img-show">
                            <li>
                              <Link href="/">Home Style 01</Link>
                              <Image
                                src="/img/home-demos/home-1.jpg"
                                alt="#"
                                width={200}
                                height={120}
                              />
                            </li>
                            <li>
                              <Link href="/index-2">Home Style 02</Link>
                              <Image
                                src="/img/home-demos/home-2.jpg"
                                alt="#"
                                width={200}
                                height={120}
                              />
                            </li>
                            <li>
                              <Link href="/index-3">Home Style 03</Link>
                              <Image
                                src="/img/home-demos/home-3.jpg"
                                alt="#"
                                width={200}
                                height={120}
                              />
                            </li>
                            <li>
                              <Link href="/index-4">Home Style 04</Link>
                              <Image
                                src="/img/home-demos/home-4.jpg"
                                alt="#"
                                width={200}
                                height={120}
                              />
                            </li>
                            <li>
                              <Link href="/index-5">
                                Home Style 05{" "}
                                <span className="menu-item-badge">video</span>
                              </Link>
                              <Image
                                src="/img/home-demos/home-5.jpg"
                                alt="#"
                                width={200}
                                height={120}
                              />
                            </li>
                            <li>
                              <Link href="/index-6">Home Style 06</Link>
                              <Image
                                src="/img/home-demos/home-6.jpg"
                                alt="#"
                                width={200}
                                height={120}
                              />
                            </li>
                            <li>
                              <Link href="/index-7">Home Style 07</Link>
                              <Image
                                src="/img/home-demos/home-7.jpg"
                                alt="#"
                                width={200}
                                height={120}
                              />
                            </li>
                            <li>
                              <Link href="/index-8">Home Style 08</Link>
                              <Image
                                src="/img/home-demos/home-8.jpg"
                                alt="#"
                                width={200}
                                height={120}
                              />
                            </li>
                            <li>
                              <Link href="/index-9">Home Style 09</Link>
                              <Image
                                src="/img/home-demos/home-9.jpg"
                                alt="#"
                                width={200}
                                height={120}
                              />
                            </li>
                            <li>
                              <Link href="/index-10">
                                Home Style 10{" "}
                                <span className="menu-item-badge">Map</span>
                              </Link>
                              <Image
                                src="/img/home-demos/home-10.jpg"
                                alt="#"
                                width={200}
                                height={120}
                              />
                            </li>
                            <li>
                              <Link href="/index-11">Home Style 11</Link>
                              <Image
                                src="/img/home-demos/home-11.jpg"
                                alt="#"
                                width={200}
                                height={120}
                              />
                            </li>
                          </ul>
                        </li>
                        <li className="menu-icon">
                          <Link href="/about">About</Link>
                          <ul>
                            <li>
                              <Link href="/about">About</Link>
                            </li>
                            <li>
                              <Link href="/service">Services</Link>
                            </li>
                            <li>
                              <Link href="/service-details">
                                Service Details
                              </Link>
                            </li>
                            <li>
                              <Link href="/portfolio">Portfolio</Link>
                            </li>
                            <li>
                              <Link href="/portfolio-2">Portfolio - 02</Link>
                            </li>
                            <li>
                              <Link href="/portfolio-details">
                                Portfolio Details
                              </Link>
                            </li>
                            <li>
                              <Link href="/team">Team</Link>
                            </li>
                            <li>
                              <Link href="/team-details">Team Details</Link>
                            </li>
                            <li>
                              <Link href="/faq">FAQ</Link>
                            </li>
                            <li>
                              <Link href="/locations">
                                Google Map Locations
                              </Link>
                            </li>
                          </ul>
                        </li>
                        <li className="menu-icon">
                          <Link href="/shop">Property</Link>
                          <ul>
                            <li>
                              <Link href="/shop">Property Grid</Link>
                            </li>
                            <li>
                              <Link href="/shop-list">Property List</Link>
                            </li>
                            <li>
                              <Link href="/shop-grid">Property No Sidebar</Link>
                            </li>
                            <li>
                              <Link href="/shop-left-sidebar">
                                Property Left sidebar
                              </Link>
                            </li>
                            <li>
                              <Link href="/shop-right-sidebar">
                                Property right sidebar
                              </Link>
                            </li>
                            <li>
                              <Link href="/product-details">
                                Property details
                              </Link>
                            </li>
                            <li>
                              <a href="#">
                                Other Pages{" "}
                                <span className="float-end">&gt;&gt;</span>
                              </a>
                              <ul>
                                <li>
                                  <Link href="/cart">Cart</Link>
                                </li>
                                <li>
                                  <Link href="/wishlist">Wishlist</Link>
                                </li>
                                <li>
                                  <Link href="/checkout">Checkout</Link>
                                </li>
                                <li>
                                  <Link href="/order-tracking">
                                    Order Tracking
                                  </Link>
                                </li>
                                <li>
                                  <Link href="/account">My Account</Link>
                                </li>
                                <li>
                                  <Link href="/login">Sign in</Link>
                                </li>
                                <li>
                                  <Link href="/register">Register</Link>
                                </li>
                              </ul>
                            </li>
                          </ul>
                        </li>
                        <li className="menu-icon">
                          <Link href="/blog">News</Link>
                          <ul>
                            <li>
                              <Link href="/blog">News</Link>
                            </li>
                            <li>
                              <Link href="/blog-grid">News Grid</Link>
                            </li>
                            <li>
                              <Link href="/blog-left-sidebar">
                                News Left sidebar
                              </Link>
                            </li>
                            <li>
                              <Link href="/blog-right-sidebar">
                                News Right sidebar
                              </Link>
                            </li>
                            <li>
                              <Link href="/blog-details">News details</Link>
                            </li>
                          </ul>
                        </li>
                        <li className="menu-icon">
                          <a href="#">Pages</a>
                          <ul className="mega-menu">
                            <li>
                              <a href="#">Inner Pages</a>
                              <ul>
                                <li>
                                  <Link href="/portfolio">Portfolio</Link>
                                </li>
                                <li>
                                  <Link href="/portfolio-2">
                                    Portfolio - 02
                                  </Link>
                                </li>
                                <li>
                                  <Link href="/portfolio-details">
                                    Portfolio Details
                                  </Link>
                                </li>
                                <li>
                                  <Link href="/team">Team</Link>
                                </li>
                                <li>
                                  <Link href="/team-details">Team Details</Link>
                                </li>
                                <li>
                                  <Link href="/faq">FAQ</Link>
                                </li>
                              </ul>
                            </li>
                            <li>
                              <a href="#">Inner Pages</a>
                              <ul>
                                <li>
                                  <Link href="/history">History</Link>
                                </li>
                                <li>
                                  <Link href="/add-listing">Add Listing</Link>
                                </li>
                                <li>
                                  <Link href="/locations">
                                    Google Map Locations
                                  </Link>
                                </li>
                                <li>
                                  <Link href="/404">404</Link>
                                </li>
                                <li>
                                  <Link href="/contact">Contact</Link>
                                </li>
                                <li>
                                  <Link href="/coming-soon">Coming Soon</Link>
                                </li>
                              </ul>
                            </li>
                            <li>
                              <a href="#">Shop Pages</a>
                              <ul>
                                <li>
                                  <Link href="/shop">Shop</Link>
                                </li>
                                <li>
                                  <Link href="/shop-left-sidebar">
                                    Shop Left sidebar
                                  </Link>
                                </li>
                                <li>
                                  <Link href="/shop-right-sidebar">
                                    Shop right sidebar
                                  </Link>
                                </li>
                                <li>
                                  <Link href="/shop-grid">Shop Grid</Link>
                                </li>
                                <li>
                                  <Link href="/product-details">
                                    Shop details
                                  </Link>
                                </li>
                                <li>
                                  <Link href="/cart">Cart</Link>
                                </li>
                              </ul>
                            </li>
                            <li>
                              <Link href="/shop">
                                <Image
                                  src="/img/banner/menu-banner-1.jpg"
                                  alt="#"
                                  width={200}
                                  height={120}
                                />
                              </Link>
                            </li>
                          </ul>
                        </li>
                        <li>
                          <Link href="/contact">Contact</Link>
                        </li>
                      </ul>
                    </div>
                  </nav>
                </div>
              </div>
              <div className="col ltn__header-options ltn__header-options-2 mb-sm-20">
                {/* Header Search */}
                <div className="header-search-wrap">
                  <div className="header-search-1">
                    <div className="search-icon">
                      <i className="icon-search for-search-show"></i>
                      <i className="icon-cancel for-search-close"></i>
                    </div>
                  </div>
                  <div className="header-search-1-form">
                    <form id="#" method="get" action="#">
                      <input
                        type="text"
                        name="search"
                        defaultValue=""
                        placeholder="Search here..."
                      />
                      <button type="submit">
                        <span>
                          <i className="icon-search"></i>
                        </span>
                      </button>
                    </form>
                  </div>
                </div>
                {/* User Menu */}
                <div className="ltn__drop-menu user-menu">
                  <ul>
                    <li>
                      <a href="#">
                        <i className="icon-user"></i>
                      </a>
                      <ul>
                        <li>
                          <Link href="/login">Sign in</Link>
                        </li>
                        <li>
                          <Link href="/register">Register</Link>
                        </li>
                        <li>
                          <Link href="/account">My Account</Link>
                        </li>
                        <li>
                          <Link href="/wishlist">Wishlist</Link>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </div>
                {/* Mini Cart */}
                <div className="mini-cart-icon">
                  <a
                    href="#ltn__utilize-cart-menu"
                    className="ltn__utilize-toggle"
                  >
                    <i className="icon-shopping-cart"></i>
                    <sup>2</sup>
                  </a>
                </div>
                {/* Mobile Menu Button */}
                <div className="mobile-menu-toggle d-xl-none">
                  <a
                    href="#ltn__utilize-mobile-menu"
                    className="ltn__utilize-toggle"
                  >
                    <svg viewBox="0 0 800 600">
                      <path
                        d="M300,220 C300,220 520,220 540,220 C740,220 640,540 520,420 C440,340 300,200 300,200"
                        id="top"
                      ></path>
                      <path d="M300,320 L540,320" id="middle"></path>
                      <path
                        d="M300,210 C300,210 520,210 540,210 C740,210 640,530 520,410 C440,330 300,190 300,190"
                        id="bottom"
                        transform="translate(480, 320) scale(1, -1) translate(-480, -320)"
                      ></path>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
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

      {/* FOOTER AREA START */}
      <footer className="ltn__footer-area">
        <div className="footer-top-area section-bg-2 plr--5">
          <div className="container-fluid">
            <div className="row">
              <div className="col-xl-3 col-md-6 col-sm-6 col-12">
                <div className="footer-widget footer-about-widget">
                  <div className="footer-logo">
                    <div className="site-logo">
                      <Image
                        src="/img/logo-2.png"
                        alt="Logo"
                        width={120}
                        height={40}
                      />
                    </div>
                  </div>
                  <p>
                    Lorem Ipsum is simply dummy text of the and typesetting
                    industry. Lorem Ipsum is dummy text of the printing.
                  </p>
                  <div className="footer-address">
                    <ul>
                      <li>
                        <div className="footer-address-icon">
                          <i className="icon-placeholder"></i>
                        </div>
                        <div className="footer-address-info">
                          <p>Brooklyn, New York, United States</p>
                        </div>
                      </li>
                      <li>
                        <div className="footer-address-icon">
                          <i className="icon-call"></i>
                        </div>
                        <div className="footer-address-info">
                          <p>
                            <a href="tel:+0123-456789">+0123-456789</a>
                          </p>
                        </div>
                      </li>
                      <li>
                        <div className="footer-address-icon">
                          <i className="icon-mail"></i>
                        </div>
                        <div className="footer-address-info">
                          <p>
                            <a href="mailto:example@example.com">
                              example@example.com
                            </a>
                          </p>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-xl-2 col-md-6 col-sm-6 col-12">
                <div className="footer-widget footer-menu-widget clearfix">
                  <h4 className="footer-title">Company</h4>
                  <div className="footer-menu">
                    <ul>
                      <li>
                        <Link href="/about">About</Link>
                      </li>
                      <li>
                        <Link href="/blog">Blog</Link>
                      </li>
                      <li>
                        <Link href="/all-properties">All Properties</Link>
                      </li>
                      <li>
                        <Link href="/locations">Locations</Link>
                      </li>
                      <li>
                        <Link href="/faq">FAQ</Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-xl-2 col-md-6 col-sm-6 col-12">
                <div className="footer-widget footer-menu-widget clearfix">
                  <h4 className="footer-title">Services</h4>
                  <div className="footer-menu">
                    <ul>
                      <li>
                        <Link href="/order-tracking">Order tracking</Link>
                      </li>
                      <li>
                        <Link href="/wishlist">Wishlist</Link>
                      </li>
                      <li>
                        <Link href="/login">Login</Link>
                      </li>
                      <li>
                        <Link href="/account">My account</Link>
                      </li>
                      <li>
                        <Link href="/terms">Terms & Conditions</Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-xl-2 col-md-6 col-sm-6 col-12">
                <div className="footer-widget footer-menu-widget clearfix">
                  <h4 className="footer-title">Customer Care</h4>
                  <div className="footer-menu">
                    <ul>
                      <li>
                        <Link href="/login">Login</Link>
                      </li>
                      <li>
                        <Link href="/account">My account</Link>
                      </li>
                      <li>
                        <Link href="/wishlist">Wishlist</Link>
                      </li>
                      <li>
                        <Link href="/order-tracking">Order tracking</Link>
                      </li>
                      <li>
                        <Link href="/faq">FAQ</Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-xl-3 col-md-6 col-sm-12 col-12">
                <div className="footer-widget footer-newsletter-widget">
                  <h4 className="footer-title">Newsletter</h4>
                  <p>
                    Subscribe to our weekly Newsletter and receive updates via
                    email.
                  </p>
                  <div className="footer-newsletter">
                    <form action="#">
                      <input type="email" name="email" placeholder="Email*" />
                      <button type="submit">Subscribe</button>
                    </form>
                  </div>
                  <div className="ltn__social-media mt-20">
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
                        <a href="#" title="Linkedin">
                          <i className="fab fa-linkedin"></i>
                        </a>
                      </li>
                      <li>
                        <a href="#" title="Instagram">
                          <i className="fab fa-instagram"></i>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="ltn__copyright-area ltn__copyright-2 section-bg-7--- plr--5">
          <div className="container-fluid ltn__border-top-2">
            <div className="row">
              <div className="col-xl-6 ltn__copyright-2-left">
                <div className="ltn__copyright-design">
                  <p>
                    All Rights Reserved @{" "}
                    <a href="#" rel="nofollow">
                      Company
                    </a>{" "}
                    2024.
                  </p>
                </div>
              </div>
              <div className="col-xl-6 ltn__copyright-2-right">
                <div className="ltn__copyright-menu text-end">
                  <ul>
                    <li>
                      <Link href="/faq">Privacy</Link>
                    </li>
                    <li>
                      <Link href="/faq">Terms</Link>
                    </li>
                    <li>
                      <Link href="/contact">Support</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
      {/* FOOTER AREA END */}
    </div>
  );
};

export default ShopLeftSidebar;

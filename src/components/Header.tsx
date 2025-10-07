"use client";
import Link from "next/link";
import { useState } from "react";

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="ltn__header-area ltn__header-5 ltn__header-transparent--- gradient-color-4---">
      {/* Header Top Area */}
      <div className="ltn__header-top-area section-bg-6 top-area-color-white---">
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <div className="ltn__top-bar-menu">
                <ul>
                  <li>
                    {/* external mailto link → keep <a> */}
                    <a href="mailto:info@webmail.com?Subject=Flower%20greetings%20to%20you">
                      <i className="icon-mail"></i> info@webmail.com
                    </a>
                  </li>
                  <li>
                    {/* internal route → no <a> */}
                    <Link href="/locations">
                      <i className="icon-placeholder"></i> 15/A, Nest Tower, NYC
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-md-5">
              <div className="top-bar-right text-end">
                <div className="ltn__top-bar-menu">
                  <ul>
                    <li>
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
                      <div className="header-top-btn">
                        <Link href="/AddListing">Add Listing</Link>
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
                    <img src="/img/logo.png" alt="Logo" />
                  </Link>
                </div>
              </div>
            </div>
            <div className="col header-menu-column">{/* Desktop Menu */}</div>
            <div className="col ltn__header-options ltn__header-options-2 mb-sm-20">
              {/* Search */}
              <div className="header-search-wrap">
                <div className="header-search-1">
                  <div
                    className="search-icon"
                    onClick={() => setIsSearchOpen(!isSearchOpen)}
                  >
                    <i
                      className={`icon-search ${
                        isSearchOpen ? "for-search-close" : "for-search-show"
                      }`}
                    ></i>
                  </div>
                </div>
                {isSearchOpen && (
                  <div className="header-search-1-form">
                    <form>
                      <input
                        type="text"
                        name="search"
                        placeholder="Search here..."
                      />
                      <button type="submit">
                        <span>
                          <i className="icon-search"></i>
                        </span>
                      </button>
                    </form>
                  </div>
                )}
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

              {/* Cart */}
              <div className="mini-cart-icon">
                <a
                  href="#ltn__utilize-cart-menu"
                  className="ltn__utilize-toggle"
                >
                  <i className="icon-shopping-cart"></i>
                  <sup>2</sup>
                </a>
              </div>

              {/* Mobile Menu Toggle */}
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
                      transform="translate(480, 320) scale(1, -1) translate(-480, -318) "
                    ></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

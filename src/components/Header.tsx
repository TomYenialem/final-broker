"use client";

import Link from "next/link";
import { useState } from "react";
import { useIsAuthenticated, useLogout } from "@/hooks/useAuth";
import { useAuthStore } from "@/store/authStore";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname(); // 👈 get current path
  const isHomePage = pathname === "/"; // check if it's homepage
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const { isAuthenticated, user, hasHydrated } = useIsAuthenticated();
  const logoutMutation = useLogout();

  const handleLogoutClick = () => setShowLogoutModal(true);
  const handleLogoutConfirm = () => {
    setShowLogoutModal(false);
    logoutMutation.mutate();
  };

  return (
    <header className="ltn__header-area ltn__header-5 ltn__header-logo-and-mobile-menu-in-mobile ltn__header-logo-and-mobile-menu ltn__header-transparent gradient-color-4---">
      {/* Top Area */}
      <div
        className={`ltn__header-top-area ${
          isHomePage ? "top-area-color-white" : "bg-dark color-white"
        }`}
      >
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <div className="ltn__top-bar-menu">
                <ul>
                  <li>
                    <a href="mailto:tsegayeweb@gmail.com">
                      <i className="icon-mail"></i> tsegayeweb@gmail.com
                    </a>
                  </li>
                  <li>
                    <Link href="/locations">
                      <i className="icon-placeholder"></i> Angola, Africa
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-md-5 text-end">
              <div className="ltn__top-bar-menu">
                <ul>
                  <li></li>
                  <li>
                    <div className="ltn__social-media">
                      <ul>
                        <li>
                          <a href="#">
                            <i className="fab fa-facebook-f"></i>
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <i className="fab fa-twitter"></i>
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <i className="fab fa-instagram"></i>
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <i className="fab fa-dribbble"></i>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </li>
                  {hasHydrated && isAuthenticated && user && (
                    <li className="text-white ms-3">
                      Welcome, {user.firstName || user.role || "User"} 👋
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Middle Area */}
      <div className="ltn__header-middle-area ltn__header-sticky ltn__sticky-bg-black py-1">
        <div className="container-fluid px-3">
          <div className="d-flex align-items-center justify-content-between">
            {/* Logo */}
            <div className="site-logo-wrap d-flex align-items-center">
              <div className="site-logo m-0">
                <Link
                  href="/"
                  className="d-flex align-items-center text-decoration-none"
                >
                  <img
                    src="/img/lo.png"
                    alt="Logo"
                    width={50}
                    className="align-middle"
                  />
                  <span
                    className={`${
                      isHomePage ? "text-light" : "text-danger"
                    } fw-bold align-middle app-name`}
                    style={{ fontSize: "2rem", lineHeight: "1.2"}}
                  >
                    PALANCA
                    <span
                      className={`${
                        isHomePage ? "text-light" : "text-danger"
                      } fw-bold align-middle app-name`}
                      style={{ fontSize: "0.9rem"}}
                    >
                      BROKERS
                    </span>
                  </span>
                </Link>
              </div>
            </div>

            {/* Menu */}
            <div
              className={`header-menu-column d-flex align-items-center ${
                isHomePage ? "menu-color-white" : "menu-color-dark"
              }`}
            >
              <nav>
                <div className="ltn__main-menu">
                  <ul className="d-flex mb-0 align-items-center  navs">
                    {/* Nav Items */}
                    {[
                      "Home",
                      "About",
                      "Property",
                      "News",
                      "Pages",
                      "Contact",
                    ].map((item, idx) => (
                      <li key={idx} className=" mx-2 position-relative">
                        <Link
                          href={`/${
                            item.toLowerCase() === "home"
                              ? ""
                              : item.toLowerCase()
                          }`}
                          className="nav-link py-0 small"
                        >
                          {item}
                          <span className="underline"></span>
                        </Link>
                      </li>
                    ))}

                    {/* User Icon */}
                    <li className="menu-icon mx-2 position-relative d-flex align-items-center">
                      <div className="ltn__drop-menu user-menu position-relative">
                        <ul className="mb-0">
                          <li className="position-relative d-flex align-items-center">
                            <a
                              href="#"
                              className={`${isHomePage?"text-white":"text-danger"} fs-5 d-flex align-items-center fw-bold`}
                            >
                              <i className="icon-user"></i>
                              <span className="ms-1 small d-none d-xl-inline">
                                {hasHydrated && isAuthenticated && user
                                  ? user.firstName || user.role || "User"
                                  : "Account"}
                              </span>
                            </a>
                            <ul className="dropdown-menu p-2 bg-light text-black d-none position-absolute mt-1">
                              {isAuthenticated ? (
                                <>
                                  {user?.role === "ADMIN" && (
                                    <>
                                      <li>
                                        <Link
                                          href="/dashboard"
                                          className="dropdown-item small"
                                        >
                                          Admin Panel
                                        </Link>
                                      </li>
                                      <li>
                                        <Link
                                          href="/addlisting"
                                          className="dropdown-item small"
                                        >
                                          Add Listing
                                        </Link>
                                      </li>
                                    </>
                                  )}
                                  <li>
                                    <Link
                                      href="/account"
                                      className="dropdown-item small"
                                    >
                                      My Account
                                    </Link>
                                  </li>
                                  <li>
                                    <button
                                      onClick={handleLogoutClick}
                                      className="dropdown-item small text-black"
                                      style={{
                                        background: "none",
                                        border: "none",
                                        cursor: "pointer",
                                      }}
                                    >
                                      Logout
                                    </button>
                                  </li>
                                </>
                              ) : (
                                <>
                                  <li>
                                    <Link
                                      href="/auth/login"
                                      className="dropdown-item small"
                                    >
                                      Sign in
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      href="/auth/register"
                                      className="dropdown-item small"
                                    >
                                      Register
                                    </Link>
                                  </li>
                                </>
                              )}
                            </ul>
                          </li>
                        </ul>
                      </div>
                    </li>
                  </ul>
                </div>
              </nav>
            </div>
          </div>
        </div>

        <style jsx>{`
          .nav-link {
            color: inherit;
            text-decoration: none;
            position: relative;
          }
          .nav-link .underline {
            display: block;
            height: 2px;
            background: red;
            width: 0;
            transition: width 0.3s;
            position: absolute;
            bottom: 0;
            left: 0;
          }
          .nav-link:hover .underline {
            width: 100%;
          }

          /* User dropdown hover */
          .user-menu:hover > ul > li > .dropdown-menu {
            display: block !important;
          }

          .dropdown-menu {
            min-width: 150px;
            border-radius: 4px;
            overflow: hidden;
            z-index: 1000;
          }
          .dropdown-item {
            padding: 5px 10px;
            font-size: 0.85rem;
            color: white;
            display: block;
            text-decoration: none;
          }
          .dropdown-item:hover {
            background-color: red;
            color: white;
          }
        `}</style>
      </div>
      ;{/* Logout Modal */}
      {showLogoutModal && (
        <div
          className="ltn__modal-area ltn__add-to-cart-modal-area"
          style={{ display: "block" }}
        >
          <div className="modal fade show" style={{ display: "block" }}>
            <div className="modal-dialog modal-md" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <button
                    type="button"
                    className="close"
                    onClick={() => setShowLogoutModal(false)}
                    aria-label="Close"
                  >
                    <span aria-hidden="true">&times;</span>
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        <div className="col-12 text-center">
                          <h4>Confirm Logout</h4>
                          <p className="added-cart">
                            Are you sure you want to logout?
                          </p>
                          <div className="btn-wrapper mt-4">
                            <button
                              className="theme-btn-1 btn btn-effect-1 me-2"
                              type="button"
                              onClick={handleLogoutConfirm}
                              disabled={logoutMutation.isPending}
                            >
                              {logoutMutation.isPending
                                ? "Logging out..."
                                : "Yes, Logout"}
                            </button>
                            <button
                              className="theme-btn-2 btn btn-effect-2"
                              type="button"
                              onClick={() => setShowLogoutModal(false)}
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="modal-backdrop fade show"
            onClick={() => setShowLogoutModal(false)}
          ></div>
        </div>
      )}
    </header>
  );
}

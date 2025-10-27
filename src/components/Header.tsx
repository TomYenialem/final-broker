"use client";

import Link from "next/link";
import { useState } from "react";
import { useIsAuthenticated, useLogout } from "@/hooks/useAuth";
import { usePathname, useRouter } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const isHomePage = pathname === "/";

  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const { isAuthenticated, user, hasHydrated } = useIsAuthenticated();
  const logoutMutation = useLogout();

  const handleLogoutClick = () => setShowLogoutModal(true);
  const handleLogoutConfirm = () => {
    setShowLogoutModal(false);
    logoutMutation.mutate();
  };

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Shop", href: "#product" },
    { name: "News", href: "/news" },
    { name: "Pages", href: "/pages" },
    { name: "Contact", href: "#contact" },
  ];

  // Smooth scroll when clicking same-page anchors
  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetId = href.replace("#", "");
      const targetEl = document.getElementById(targetId);
      if (targetEl) targetEl.scrollIntoView({ behavior: "smooth" });
    } else if (href.startsWith("/")) {
      router.push(href);
    }
  };

  return (
    <header className="ltn__header-area ltn__header-5 ltn__header-logo-and-mobile-menu ltn__header-transparent gradient-color-4---">
      {/* Top Bar */}
      <div
        className={`ltn__header-top-area ${
          isHomePage ? "top-area-color-white" : "bg-dark color-white"
        }`}
      >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-7">
              <ul className="ltn__top-bar-menu list-unstyled mb-0 d-flex gap-3">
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
            <div className="col-md-5 text-end">
              <ul className="ltn__top-bar-menu list-unstyled mb-0 d-flex justify-content-end align-items-center gap-3">
                <li>
                  <div className="ltn__social-media d-flex gap-2">
                    <a href="#">
                      <i className="fab fa-facebook-f"></i>
                    </a>
                    <a href="#">
                      <i className="fab fa-twitter"></i>
                    </a>
                    <a href="#">
                      <i className="fab fa-instagram"></i>
                    </a>
                    <a href="#">
                      <i className="fab fa-dribbble"></i>
                    </a>
                  </div>
                </li>
                {hasHydrated && isAuthenticated && user && (
                  <li className="text-white">
                    Welcome, {user.firstName || user.role || "User"} 👋
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Middle / Main Header */}
      <div
        className={`${
          isHomePage
            ? "ltn__header-middle-area ltn__header-sticky ltn__sticky-bg-black py-2"
            : "ltn__header-middle-area ltn__header-sticky ltn__sticky-bg-light py-2"
        }`}
      >
        <div className="container-fluid px-3">
          <div className="d-flex align-items-center justify-content-between">
            {/* Logo */}
            <Link
              href="/"
              className="d-flex align-items-center text-decoration-none site-logo"
            >
              <img
                src="/img/lo.png"
                alt="Logo"
                width={50}
                className="me-2 align-middle"
              />
              <span
                className={`fw-bold app-name ${
                  isHomePage ? "text-light" : "text-danger"
                }`}
                style={{ fontSize: "2rem", lineHeight: "1.2" }}
              >
                PALANCA{" "}
                <span
                  className={`d-block ${
                    isHomePage ? "text-light" : "text-danger"
                  }`}
                  style={{ fontSize: "0.9rem" }}
                >
                  BROKERS
                </span>
              </span>
            </Link>

            {/* Navigation */}
            <nav
              className={`d-flex align-items-center ${
                isHomePage ? "menu-color-white" : "menu-color-dark"
              }`}
            >
              <ul className="d-flex mb-0 align-items-center navs list-unstyled">
                {navItems.map((item, idx) => (
                  <li key={idx} className="mx-2 position-relative">
                    {isHomePage && item.href.startsWith("#") ? (
                      <a
                        href={item.href}
                        onClick={(e) => handleScroll(e, item.href)}
                        className={`nav-link py-0 small  ${
                          isHomePage ? "text-light" : "text-dark"
                        }`}
                      >
                        {item.name}
                        <span className="underline"></span>
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className={`nav-link py-0 small ${
                          isHomePage ? "text-light" : "text-dark"
                        } `}
                      >
                        {item.name}
                        <span className="underline"></span>
                      </Link>
                    )}
                  </li>
                ))}

                {/* User Menu */}
                <li className="menu-icon mx-2 position-relative d-flex align-items-center">
                  <div className="ltn__drop-menu user-menu position-relative">
                    <ul className="mb-0">
                      <li className="position-relative d-flex align-items-center">
                        <a
                          href="#"
                          className={`${
                            isHomePage ? "text-white" : "text-danger"
                          } fs-5 d-flex align-items-center fw-bold`}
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
            </nav>
          </div>
        </div>
      </div>

      {/* Logout Modal */}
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
                <div className="modal-body text-center">
                  <h4>Confirm Logout</h4>
                  <p>Are you sure you want to logout?</p>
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
          <div
            className="modal-backdrop fade show"
            onClick={() => setShowLogoutModal(false)}
          ></div>
        </div>
      )}
    </header>
  );
}

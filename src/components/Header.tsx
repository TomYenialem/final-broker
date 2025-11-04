"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useIsAuthenticated, useLogout } from "@/hooks/useAuth";
import { usePathname, useRouter } from "next/navigation";
import LanguageSelector from "./pages/LanguageSelector";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const isHomePage = pathname === "/";

  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isMenuOpen, setIsMenuOpen] =useState(false);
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
    { name: "Services", href: "/page/serviceDetails" },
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
  useEffect(() => {
    document.body.classList.toggle("menu-open", isMenuOpen);
  }, [isMenuOpen]);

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
              <ul className="ltn__top-bar-menu list-unstyled mb-0 d-flex gap-5">
                <li className={`${isHomePage ? "text-light" : "text-white"}`}>
                  <i className="icon-mail text-danger"></i> tsegayeweb@gmail.com
                </li>
                <li className={` ${isHomePage ? "text-light" : "text-white"}`}>
                  <i className={`icon-placeholder text-danger`}></i> Angola,
                  Africa
                </li>
              </ul>
            </div>
            <div className="col-md-5 text-end">
              <ul className="ltn__top-bar-menu list-unstyled mb-0 d-flex justify-content-end align-items-center gap-5">
                <div className="ltn__drop-menu ltn__currency-menu ltn__language-menu ">
                  <ul>
                    <LanguageSelector />
                  </ul>
                </div>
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
            ? "ltn__header-middle-area ltn__header-sticky ltn__sticky-bg-black py-0"
            : "ltn__header-middle-area ltn__header-sticky ltn__sticky-bg-light py-0"
        }`}
      >
        <div className="container-fluid px-4 position-relative">
          <nav
            className={`navbar navbar-expand-lg ${
              isHomePage ? "navbar-dark" : "navbar-light"
            }`}
          >
            {/* Logo */}
            <Link href="/" className="navbar-brand d-flex align-items-center">
              <img src="/img/lo.png" alt="Logo" width={50} className="me-2" />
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

            {/* Custom Menu Button */}
            <button
              className={`menu-btn ${isMenuOpen ? "open" : ""} ${
                isHomePage ? "white-icon" : "black-icon"
              }`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-label="Toggle navigation"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>

            {/* Backdrop */}
            <div
              className={`mobile-backdrop ${isMenuOpen ? "show" : ""}`}
              onClick={() => setIsMenuOpen(false)}
            ></div>

            {/* Nav Menu */}
            <div
              className={`navbar-collapse offcanvas-collapse justify-content-end ${
                isMenuOpen ? "open" : ""
              }`}
            >
              <ul className="navbar-nav mb-2 mb-lg-0 align-items-lg-center">
                {navItems.map((item, idx) => (
                  <li
                    key={idx}
                    className="nav-item mx-lg-2 fade-in position-relative"
                    style={{ animationDelay: `${idx * 0.1 + 0.2}s` }}
                  >
                    {isHomePage && item.href.startsWith("#") ? (
                      <a
                        href={item.href}
                        onClick={(e) => {
                          handleScroll(e, item.href);
                          setIsMenuOpen(false);
                        }}
                        className={`nav-link nav-underline small ${
                          isHomePage ? "text-light" : "text-dark"
                        }`}
                      >
                        {item.name}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        className={`nav-link nav-underline small ${
                          isHomePage ? "text-light" : "text-dark"
                        }`}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    )}
                  </li>
                ))}

                {/* User Dropdown */}
                <li
                  className="nav-item dropdown mx-lg-2 fade-in"
                  style={{ animationDelay: `${navItems.length * 0.1 + 0.3}s` }}
                >
                  <a
                    className={`nav-link dropdown-toggle ${
                      isHomePage ? "text-light" : "text-danger"
                    } fs-5 fw-bold`}
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                  >
                    <i className="icon-user"></i>
                    <span className="ms-1 small d-none d-xl-inline">
                      {hasHydrated && isAuthenticated && user
                        ? user.firstName || user.role || "User"
                        : "Account"}
                    </span>
                  </a>
                  <ul className="dropdown-menu dropdown-menu-end p-2">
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
                                href="/dashboard/addlisting"
                                className="dropdown-item small"
                              >
                                Add Listing
                              </Link>
                            </li>
                          </>
                        )}
                        <li>
                          <Link href="/account" className="dropdown-item small">
                            My Account
                          </Link>
                        </li>
                        <li>
                          <button
                            onClick={handleLogoutClick}
                            className="dropdown-item small  border-0 text-black"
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
          </nav>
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

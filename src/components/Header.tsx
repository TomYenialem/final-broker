"use client";
import Link from "next/link";
import { useState } from "react";
import { useIsAuthenticated, useLogout } from "@/hooks/useAuth";
import { useAuthStore } from "@/store/authStore";

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const { isAuthenticated, user, hasHydrated } = useIsAuthenticated();
  const logoutMutation = useLogout();

  const handleLogoutClick = () => {
    setShowLogoutModal(true);
  };

  const handleLogoutConfirm = () => {
    setShowLogoutModal(false);
    logoutMutation.mutate();
  };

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
                    <a href="mailto:info@webmail.com?Subject=Flower%20greetings%20to%20you">
                      <i className="icon-mail"></i>tsegayeweb@gmail.com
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
                      <div className="top-bar-info p-2">
                        {hasHydrated && isAuthenticated && user ? (
                          <span>
                            Welcome, {user.firstName || user.role || "User"} 👋
                          </span>
                        ) : (
                          ""
                        )}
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
            {/* Logo */}
            <div className="col">
              <div className="site-logo-wrap">
                <div className="site-logo">
                  <Link href="/">
                    <img src="/img/logo.png" alt="Logo" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Middle Menu */}
            <div className="col header-menu-column">
              <div className="header-menu d-none d-xl-block">
                <nav>
                  <div className="ltn__main-menu">
                    <ul>
                      <li>
                        <Link href="/">Home</Link>
                      </li>
                      <li>
                        <Link href="/about">About</Link>
                      </li>
                      <li>
                        <Link href="/listings">Listings</Link>
                      </li>
                      <li>
                        <Link href="/contact">Contact</Link>
                      </li>
                    </ul>
                  </div>
                </nav>
              </div>
            </div>

            {/* Right Options */}
            <div className="col ltn__header-options ltn__header-options-2 mb-sm-20">
              {/* User Menu */}
              <div className="ltn__drop-menu user-menu">
                <ul>
                  <li>
                    <a href="#">
                      <i className="icon-user"></i>
                    </a>
                    <ul>
                      {isAuthenticated ? (
                        <>
                          {user?.role === "ADMIN" && (
                            <>
                              <li>
                                <Link href="/dashboard">Admin Panel</Link>
                              </li>
                              <li>
                                <Link href="/addlisting">Add Listing</Link>
                              </li>
                            </>
                          )}

                          <li>
                            <Link href="/account">My Account</Link>
                          </li>

                          <li>
                            <button
                              onClick={handleLogoutClick}
                              className="dropdown-item"
                              style={{
                                background: "none",
                                border: "none",
                                width: "100%",
                                textAlign: "left",
                                cursor: "pointer",
                                padding: "10px 20px",
                              }}
                            >
                              Logout
                            </button>
                          </li>
                        </>
                      ) : (
                        <>
                          <li>
                            <Link href="/auth/login">Sign in</Link>
                          </li>
                          <li>
                            <Link href="/auth/register">Register</Link>
                          </li>
                        </>
                      )}
                    </ul>
                  </li>
                </ul>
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

      {/* LOGOUT CONFIRMATION MODAL */}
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
                        <div className="col-12">
                          <div className="modal-product-info text-center">
                            <h4>CONFIRM LOGOUT</h4>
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
          </div>
          <div
            className="modal-backdrop fade show"
            onClick={() => setShowLogoutModal(false)}
          ></div>
        </div>
      )}
    </header>
  );
};

export default Header;

// "use client";

// import Link from "next/link";

// export default function Header() {
//   return (
//     <header className="ltn__header-area ltn__header-5 ltn__header-transparent--- gradient-color-4---">
//       {/* ======= Top Header ======= */}
//       <div className="ltn__header-top-area section-bg-6 top-area-color-white---">
//         <div className="container">
//           <div className="row">
//             {/* Left Section */}
//             <div className="col-md-7">
//               <div className="ltn__top-bar-menu">
//                 <ul>
//                   <li>
//                     <a href="mailto:info@webmail.com?Subject=Flower%20greetings%20to%20you">
//                       <i className="icon-mail"></i> info@webmail.com
//                     </a>
//                   </li>
//                   <li>
//                     <Link href="/locations">
//                       <i className="icon-placeholder"></i> 15/A, Nest Tower, NYC
//                     </Link>
//                   </li>
//                 </ul>
//               </div>
//             </div>

//             {/* Right Section */}
//             <div className="col-md-5">
//               <div className="top-bar-right text-end">
//                 <div className="ltn__top-bar-menu">
//                   <ul>
//                     {/* Language Menu (Hidden) */}
//                     <li className="d-none">
//                       <div className="ltn__drop-menu ltn__currency-menu ltn__language-menu">
//                         <ul>
//                           <li>
//                             <a href="#" className="dropdown-toggle">
//                               <span className="active-currency">English</span>
//                             </a>
//                             <ul>
//                               <li>
//                                 <a href="#">Arabic</a>
//                               </li>
//                               <li>
//                                 <a href="#">Bengali</a>
//                               </li>
//                               <li>
//                                 <a href="#">Chinese</a>
//                               </li>
//                               <li>
//                                 <a href="#">English</a>
//                               </li>
//                               <li>
//                                 <a href="#">French</a>
//                               </li>
//                               <li>
//                                 <a href="#">Hindi</a>
//                               </li>
//                             </ul>
//                           </li>
//                         </ul>
//                       </div>
//                     </li>

//                     {/* Social Media */}
//                     <li>
//                       <div className="ltn__social-media">
//                         <ul>
//                           <li>
//                             <a href="#" title="Facebook">
//                               <i className="fab fa-facebook-f"></i>
//                             </a>
//                           </li>
//                           <li>
//                             <a href="#" title="Twitter">
//                               <i className="fab fa-twitter"></i>
//                             </a>
//                           </li>
//                           <li>
//                             <a href="#" title="Instagram">
//                               <i className="fab fa-instagram"></i>
//                             </a>
//                           </li>
//                           <li>
//                             <a href="#" title="Dribbble">
//                               <i className="fab fa-dribbble"></i>
//                             </a>
//                           </li>
//                         </ul>
//                       </div>
//                     </li>

//                     {/* Add Listing Button */}
//                     <li>
//                       <div className="header-top-btn">
//                         <Link href="/add-listing">Add Listing</Link>
//                       </div>
//                     </li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ======= Middle Header ======= */}
//       <div className="ltn__header-middle-area ltn__header-sticky ltn__sticky-bg-white">
//         <div className="container">
//           <div className="row">
//             {/* Logo */}
//             <div className="col">
//               <div className="site-logo-wrap">
//                 <div className="site-logo">
//                   <Link href="/">
//                     <img src="/img/logo.png" alt="Logo" />
//                   </Link>
//                 </div>
//                 <div className="get-support clearfix d-none">
//                   <div className="get-support-icon">
//                     <i className="icon-call"></i>
//                   </div>
//                   <div className="get-support-info">
//                     <h6>Get Support</h6>
//                     <h4>
//                       <a href="tel:+123456789">123-456-789-10</a>
//                     </h4>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Navigation Menu */}
//             <div className="col header-menu-column">
//               <div className="header-menu d-none d-xl-block">
//                 <nav>
//                   <div className="ltn__main-menu">
//                     <ul>
//                       <li className="menu-icon">
//                         <Link href="/">Home</Link>
//                       </li>

//                       <li className="menu-icon">
//                         <Link href="/about">About</Link>
//                         <ul>
//                           <li>
//                             <Link href="/about">About</Link>
//                           </li>
//                           <li>
//                             <Link href="/service">Services</Link>
//                           </li>
//                           <li>
//                             <Link href="/service-details">Service Details</Link>
//                           </li>
//                           <li>
//                             <Link href="/portfolio">Portfolio</Link>
//                           </li>
//                           <li>
//                             <Link href="/portfolio-2">Portfolio - 02</Link>
//                           </li>
//                           <li>
//                             <Link href="/portfolio-details">
//                               Portfolio Details
//                             </Link>
//                           </li>
//                           <li>
//                             <Link href="/team">Team</Link>
//                           </li>
//                           <li>
//                             <Link href="/team-details">Team Details</Link>
//                           </li>
//                           <li>
//                             <Link href="/faq">FAQ</Link>
//                           </li>
//                           <li>
//                             <Link href="/locations">Google Map Locations</Link>
//                           </li>
//                         </ul>
//                       </li>

//                       <li className="menu-icon">
//                         <Link href="/shop">Property</Link>
//                         <ul>
//                           <li>
//                             <Link href="/shop">Property Grid</Link>
//                           </li>
//                           <li>
//                             <Link href="/shop-list">Property List</Link>
//                           </li>
//                           <li>
//                             <Link href="/shop-grid">Property No Sidebar</Link>
//                           </li>
//                           <li>
//                             <Link href="/shop-left-sidebar">
//                               Property Left Sidebar
//                             </Link>
//                           </li>
//                           <li>
//                             <Link href="/shop-right-sidebar">
//                               Property Right Sidebar
//                             </Link>
//                           </li>
//                           <li>
//                             <Link href="/product-details">
//                               Property Details
//                             </Link>
//                           </li>
//                         </ul>
//                       </li>

//                       <li className="menu-icon">
//                         <Link href="/blog">News</Link>
//                         <ul>
//                           <li>
//                             <Link href="/blog">News</Link>
//                           </li>
//                           <li>
//                             <Link href="/blog-grid">News Grid</Link>
//                           </li>
//                           <li>
//                             <Link href="/blog-left-sidebar">
//                               News Left Sidebar
//                             </Link>
//                           </li>
//                           <li>
//                             <Link href="/blog-right-sidebar">
//                               News Right Sidebar
//                             </Link>
//                           </li>
//                           <li>
//                             <Link href="/blog-details">News Details</Link>
//                           </li>
//                         </ul>
//                       </li>

//                       <li className="menu-icon">
//                         <Link href="#">Pages</Link>
//                         <ul className="mega-menu">
//                           <li>
//                             <Link href="#">Inner Pages</Link>
//                             <ul>
//                               <li>
//                                 <Link href="/portfolio">Portfolio</Link>
//                               </li>
//                               <li>
//                                 <Link href="/team">Team</Link>
//                               </li>
//                               <li>
//                                 <Link href="/faq">FAQ</Link>
//                               </li>
//                             </ul>
//                           </li>
//                           <li>
//                             <Link href="#">More Pages</Link>
//                             <ul>
//                               <li>
//                                 <Link href="/history">History</Link>
//                               </li>
//                               <li>
//                                 <Link href="/add-listing">Add Listing</Link>
//                               </li>
//                               <li>
//                                 <Link href="/locations">
//                                   Google Map Locations
//                                 </Link>
//                               </li>
//                               <li>
//                                 <Link href="/404">404</Link>
//                               </li>
//                               <li>
//                                 <Link href="/contact">Contact</Link>
//                               </li>
//                               <li>
//                                 <Link href="/coming-soon">Coming Soon</Link>
//                               </li>
//                             </ul>
//                           </li>
//                           <li>
//                             <Link href="/shop">
//                               <img
//                                 src="/img/banner/menu-banner-1.jpg"
//                                 alt="Menu Banner"
//                               />
//                             </Link>
//                           </li>
//                         </ul>
//                       </li>

//                       <li>
//                         <Link href="/contact">Contact</Link>
//                       </li>
//                     </ul>
//                   </div>
//                 </nav>
//               </div>
//             </div>

//             {/* Header Options */}
//             <div className="col ltn__header-options ltn__header-options-2 mb-sm-20">
//               {/* Search */}
//               <div className="header-search-wrap">
//                 <div className="header-search-1">
//                   <div className="search-icon">
//                     <i className="icon-search for-search-show"></i>
//                     <i className="icon-cancel for-search-close"></i>
//                   </div>
//                 </div>
//                 <div className="header-search-1-form">
//                   <form method="get" action="#">
//                     <input
//                       type="text"
//                       name="search"
//                       placeholder="Search here..."
//                     />
//                     <button type="submit">
//                       <span>
//                         <i className="icon-search"></i>
//                       </span>
//                     </button>
//                   </form>
//                 </div>
//               </div>

//               {/* User Menu */}
//               <div className="ltn__drop-menu user-menu">
//                 <ul>
//                   <li>
//                     <a href="#">
//                       <i className="icon-user"></i>
//                     </a>
//                     <ul>
//                       <li>
//                         <Link href="/login">Sign in</Link>
//                       </li>
//                       <li>
//                         <Link href="/register">Register</Link>
//                       </li>
//                       <li>
//                         <Link href="/account">My Account</Link>
//                       </li>
//                       <li>
//                         <Link href="/wishlist">Wishlist</Link>
//                       </li>
//                     </ul>
//                   </li>
//                 </ul>
//               </div>

//               {/* Cart */}
//               <div className="mini-cart-icon">
//                 <a
//                   href="#ltn__utilize-cart-menu"
//                   className="ltn__utilize-toggle"
//                 >
//                   <i className="icon-shopping-cart"></i>
//                   <sup>2</sup>
//                 </a>
//               </div>

//               {/* Mobile Menu Toggle */}
//               <div className="mobile-menu-toggle d-xl-none">
//                 <a
//                   href="#ltn__utilize-mobile-menu"
//                   className="ltn__utilize-toggle"
//                 >
//                   <svg viewBox="0 0 800 600">
//                     <path
//                       d="M300,220 C300,220 520,220 540,220 C740,220 640,540 520,420 C440,340 300,200 300,200"
//                       id="top"
//                     ></path>
//                     <path d="M300,320 L540,320" id="middle"></path>
//                     <path
//                       d="M300,210 C300,210 520,210 540,210 C740,210 640,530 520,410 C440,330 300,190 300,190"
//                       id="bottom"
//                       transform="translate(480, 320) scale(1, -1) translate(-480, -318)"
//                     ></path>
//                   </svg>
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }




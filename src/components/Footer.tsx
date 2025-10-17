"use client";

import Link from "next/link";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import Copyright from "./pages/Copyright";

export default function CallToActionAndFooter() {
  return (
    <>
      {/* ✅ CALL TO ACTION SECTION */}
      <div
        className="ltn__call-to-action-area call-to-action-6 before-bg-bottom"
        data-bs-bg="img/1.jpg"
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="call-to-action-inner call-to-action-inner-6 ltn__secondary-bg position-relative text-center">
                <div className="coll-to-info text-color-white">
                  <h1>Ready to buy or sell with confidence?</h1>
                  <p>
                    Discover trusted listings for cars, houses, land, and heavy
                    machineries across Angola and Africa.
                  </p>
                </div>
                <div className="btn-wrapper">
                  <Link href="/listings" className="btn btn-effect-3 btn-white">
                    Explore Listings →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ FOOTER AREA */}
      <footer className="ltn__footer-area">
        <div className="footer-top-area section-bg-2 plr--5">
          <div className="container-fluid">
            <div className="row">
              {/* Company Info */}
              <div className="col-xl-3 col-md-6 col-sm-6 col-12">
                <div className="footer-widget footer-about-widget">
                  <div className="footer-logo">
                    <div className="site-logo">
                      <img src="/img/logo-2.png" alt="Logo" />
                    </div>
                  </div>
                  <p>
                    Your trusted marketplace for verified cars, houses, land,
                    and industrial machines — connecting buyers and sellers
                    across Angola and Africa.
                  </p>
                  <div className="footer-address">
                    <ul>
                      <li>
                        <div className="footer-address-icon">
                          <FaMapMarkerAlt />
                        </div>
                        <div className="footer-address-info">
                          <p>Luanda, Angola, Africa</p>
                        </div>
                      </li>
                      <li>
                        <div className="footer-address-icon">
                          <FaPhoneAlt />
                        </div>
                        <div className="footer-address-info">
                          <p>
                            <a href="tel:+244927383429">+244 927 383 429</a>
                          </p>
                          <p>
                            <a href="tel:+244943892257">+244 943 892 257</a>
                          </p>
                        </div>
                      </li>
                      <li>
                        <div className="footer-address-icon">
                          <FaEnvelope />
                        </div>
                        <div className="footer-address-info">
                          <p>
                            <a href="mailto:tsegayeweb@gmail.com">
                              tsegayeweb@gmail.com
                            </a>
                          </p>
                        </div>
                      </li>
                    </ul>
                  </div>

                  {/* ✅ Social Media Icons */}
                  <div className="ltn__social-media mt-20">
                    <ul className="flex space-x-3">
                      <li>
                        <a
                          href="https://facebook.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Facebook"
                        >
                          <FaFacebookF size={18} />
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://twitter.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Twitter"
                        >
                          <FaTwitter size={18} />
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://linkedin.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          title="LinkedIn"
                        >
                          <FaLinkedinIn size={18} />
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://youtube.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          title="YouTube"
                        >
                          <FaYoutube size={18} />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Company Links */}
              <div className="col-xl-3 col-md-6 col-sm-6 col-12">
                <div className="footer-widget footer-menu-widget clearfix">
                  <h4 className="footer-title">Company</h4>
                  <div className="footer-menu">
                    <ul>
                      <li>
                        <Link href="/about">About Us</Link>
                      </li>
                      <li>
                        <Link href="/blog">Blog</Link>
                      </li>
                      <li>
                        <Link href="/listings">All Listings</Link>
                      </li>
                      <li>
                        <Link href="/contact">Contact</Link>
                      </li>
                      <li>
                        <Link href="/faq">FAQ</Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Services */}
              <div className="col-xl-3 col-md-6 col-sm-6 col-12">
                <div className="footer-widget footer-menu-widget clearfix">
                  <h4 className="footer-title">Our Services</h4>
                  <div className="footer-menu">
                    <ul>
                      <li>
                        <Link href="/sell">List Your Property</Link>
                      </li>
                      <li>
                        <Link href="/valuation">Market Valuation</Link>
                      </li>
                      <li>
                        <Link href="/agents">Find Agents</Link>
                      </li>
                      <li>
                        <Link href="/support">Support</Link>
                      </li>
                      <li>
                        <Link href="/terms">Terms & Conditions</Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Customer Care */}
              <div className="col-xl-3 col-md-6 col-sm-6 col-12">
                <div className="footer-widget footer-menu-widget clearfix">
                  <h4 className="footer-title">Customer Care</h4>
                  <div className="footer-menu">
                    <ul>
                      <li>
                        <Link href="/login">Login</Link>
                      </li>
                      <li>
                        <Link href="/account">My Account</Link>
                      </li>
                      <li>
                        <Link href="/wishlist">Wish List</Link>
                      </li>
                      <li>
                        <Link href="/support">Help & Support</Link>
                      </li>
                      <li>
                        <Link href="/contact">Contact Us</Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="ltn__copyright-area ltn__copyright-2 section-bg-7 plr--5">
          <div className="container-fluid ltn__border-top-2">
            <div className="row">
              <div className="col-md-6 col-12">
                <div className="ltn__copyright-design clearfix">
                  <p>
                    © <Copyright /> Angola — All Rights Reserved
                  </p>
                </div>
              </div>
              <div className="col-md-6 col-12 align-self-center">
                <div className="ltn__copyright-menu text-end">
                  <ul>
                    <li>
                      <Link href="/terms">Terms & Conditions</Link>
                    </li>
                    <li>
                      <Link href="/privacy">Privacy Policy</Link>
                    </li>
                    <li>
                      <Link href="/contact">Contact</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

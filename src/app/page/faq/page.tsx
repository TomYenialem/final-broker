"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaHome,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaUserShield,
  FaCashRegister,
  FaTruckMoving,
  FaFileAlt,
} from "react-icons/fa";

export default function FAQPage() {
  return (
    <div className="body-wrapper details">
      {/* BREADCRUMB AREA START */}
      <section
        className="ltn__breadcrumb-area text-left bg-overlay-white-30 bg-image"
        style={{
          backgroundImage: "url('/img/bg/14.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "80px 0",
        }}
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="ltn__breadcrumb-inner text-white">
                <h1 className="page-title">Frequently Asked Questions</h1>
                <div className="ltn__breadcrumb-list">
                  <ul>
                    <li className="text-danger">
                      <Link href="/">
                        <span className="ltn__secondary-color ">
                          <FaHome />
                        </span>{" "}
                        Home
                      </Link>
                    </li>
                    <li>FAQ</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* BREADCRUMB AREA END */}

      {/* FAQ AREA START */}
      <section className="ltn__faq-area mb-100 py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-10 faq">
              <div className="ltn__faq-inner ltn__faq-inner-2">
                <div id="accordion_2">
                  {/* Card 1 */}
                  <div className="card">
                    <h6
                      className="collapsed ltn__card-title"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq-item-2-1"
                      aria-expanded="false"
                    >
                      How do I buy land in Angola through Palanca Brokers?
                    </h6>
                    <div
                      id="faq-item-2-1"
                      className="collapse"
                      data-bs-parent="#accordion_2"
                    >
                      <div className="card-body">
                        <p>
                          Buying land with Palanca Brokers is simple: search
                          verified listings, contact the listing agent via the
                          contact button, and request the property dossier
                          (title document, zoning map, and recent survey). Our
                          local partners can assist you with due diligence,
                          paperwork translation, and negotiation. Typical steps:
                        </p>
                        <ol>
                          <li>
                            Find the listing and request the full dossier.
                          </li>
                          <li>Book a viewing or remote inspection with us.</li>
                          <li>
                            Negotiate terms and sign a reservation agreement.
                          </li>
                          <li>
                            Complete transfer paperwork with a public notary
                            (Cartório).
                          </li>
                        </ol>
                        <p>
                          Estimated timeline: 4–10 weeks depending on
                          documentation and whether the land is urban or rural.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div className="card">
                    <h6
                      className="ltn__card-title"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq-item-2-2"
                      aria-expanded="true"
                    >
                      What documents are required to purchase property?
                    </h6>
                    <div
                      id="faq-item-2-2"
                      className="collapse show"
                      data-bs-parent="#accordion_2"
                    >
                      <div className="card-body">
                        <p>For most purchases we require:</p>
                        <ul>
                          <li>
                            Government-issued ID (passport or BI for Angolan
                            citizens)
                          </li>
                          <li>Proof of address</li>
                          <li>Tax number (NIF) where applicable</li>
                          <li>Signed purchase reservation or sale contract</li>
                          <li>
                            Original property title or land registry extract
                          </li>
                        </ul>
                        <p>
                          For international buyers we offer support to obtain
                          local tax identification and to appoint a legal
                          representative.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card 3 */}
                  <div className="card">
                    <h6
                      className="collapsed ltn__card-title"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq-item-2-3"
                      aria-expanded="false"
                    >
                      How do I list my property, vehicle or machine on Palanca
                      Brokers?
                    </h6>
                    <div
                      id="faq-item-2-3"
                      className="collapse"
                      data-bs-parent="#accordion_2"
                    >
                      <div className="card-body">
                        <p>
                          Listing is quick — create an account, click "Sell /
                          List an Item", choose the category (Land, House,
                          Vehicle, Machinery), and fill out the listing form
                          with photos, price, and documents. We offer a free
                          basic listing and paid premium packages that include a
                          featured spot, professional photos, and highlighted
                          badges.
                        </p>
                        <p>
                          Typical verification time for documents: 24–72 hours.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card 4 */}
                  <div className="card">
                    <h6
                      className="collapsed ltn__card-title"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq-item-2-4"
                      aria-expanded="false"
                    >
                      What fees and commissions does Palanca Brokers charge?
                    </h6>
                    <div
                      id="faq-item-2-4"
                      className="collapse"
                      data-bs-parent="#accordion_2"
                    >
                      <div className="card-body">
                        <p>
                          We charge a transparent service fee depending on the
                          category:
                        </p>
                        <ul>
                          <li>
                            Land & Properties: 2%–4% of the sale price
                            (negotiable for high-value transactions)
                          </li>
                          <li>
                            Vehicles: flat listing fee + 1% success commission
                          </li>
                          <li>
                            Machinery: 1.5%–3% depending on value and logistics
                            complexity
                          </li>
                        </ul>
                        <p>
                          Paid premium listing packages are optional and priced
                          separately.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card 5 */}
                  <div className="card">
                    <h6
                      className="collapsed ltn__card-title"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq-item-2-5"
                      aria-expanded="false"
                    >
                      How secure is my personal and transaction data?
                    </h6>
                    <div
                      id="faq-item-2-5"
                      className="collapse"
                      data-bs-parent="#accordion_2"
                    >
                      <div className="card-body">
                        <p>
                          Security is a top priority. Palanca Brokers uses
                          TLS/SSL encryption for all web traffic and stores
                          sensitive documents in encrypted storage. We also
                          perform manual verification on high-value listings and
                          enable two-factor authentication (2FA) for account
                          protection.
                        </p>
                        <p>
                          Never share full payment credentials in chat or email
                          — always use our secure payment flow or escrow
                          services for large transactions.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card 6 */}
                  <div className="card">
                    <h6
                      className="collapsed ltn__card-title"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq-item-2-6"
                      aria-expanded="false"
                    >
                      Can I finance a purchase through Palanca Brokers?
                    </h6>
                    <div
                      id="faq-item-2-6"
                      className="collapse"
                      data-bs-parent="#accordion_2"
                    >
                      <div className="card-body">
                        <p>
                          We partner with local banks and microfinance lenders
                          to provide financing options for property and vehicle
                          purchases. Loan approval depends on lender criteria —
                          we can introduce you and help with documentation.
                          Typical down payment ranges from 10%–30%.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card 7 */}
                  <div className="card">
                    <h6
                      className="collapsed ltn__card-title"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq-item-2-7"
                      aria-expanded="false"
                    >
                      How does shipping and import for vehicles/machinery work?
                    </h6>
                    <div
                      id="faq-item-2-7"
                      className="collapse"
                      data-bs-parent="#accordion_2"
                    >
                      <div className="card-body">
                        <p>
                          For cross-border deals and imports, Palanca Brokers
                          offers logistics partnerships for transport, customs
                          clearance, and on-site delivery. Import duties and VAT
                          depend on the product class — we provide estimated
                          landed cost before you confirm the purchase.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card 8 */}
                  <div className="card">
                    <h6
                      className="collapsed ltn__card-title"
                      data-bs-toggle="collapse"
                      data-bs-target="#faq-item-2-8"
                      aria-expanded="false"
                    >
                      What should I do if a sale doesn’t go as planned?
                    </h6>
                    <div
                      id="faq-item-2-8"
                      className="collapse"
                      data-bs-parent="#accordion_2"
                    >
                      <div className="card-body">
                        <p>
                          Contact support immediately via the contact page or
                          the emergency hotline. We offer mediation services to
                          resolve disputes and, when necessary, can recommend
                          legal counsel experienced in Angolan property and
                          trade law.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Support CTA */}
                <div className="need-support text-center mt-5">
                  <h2>Still need help? Reach out to support 24/7:</h2>
                  <div className="btn-wrapper mb-3">
                    <Link href="/contact" className="theme-btn-1 btn">
                      Contact Us
                    </Link>
                  </div>
                  <h3>
                    <FaPhoneAlt /> +244 943 982 257 (Luanda)
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* FAQ AREA END */}

      {/* COUNTER UP AREA START */}
      <section className="ltn__counterup-area section-bg-1 pt-5 pb-5 bg-secondary text-white">
        <div className="container">
          <div className="row text-center gy-4">
            <div className="col-md-3 col-sm-6 align-self-center">
              <div className="ltn__counterup-item">
                <div className="counter-icon mb-2">
                  <FaMapMarkerAlt size={28} className="ltn__secondary-color" />
                </div>
                <h1 className="mb-0">1,240+</h1>
                <h6 className="text-light">Total Verified Listings</h6>
              </div>
            </div>

            <div className="col-md-3 col-sm-6 align-self-center">
              <div className="ltn__counterup-item">
                <div className="counter-icon mb-2">
                  <FaUserShield size={28} className="ltn__secondary-color" />
                </div>
                <h1 className="mb-0">3,500+</h1>
                <h6 className="text-light">Verified Buyers & Sellers</h6>
              </div>
            </div>

            <div className="col-md-3 col-sm-6 align-self-center">
              <div className="ltn__counterup-item">
                <div className="counter-icon mb-2">
                  <FaTruckMoving size={28} className="ltn__secondary-color" />
                </div>
                <h1 className="mb-0">420+</h1>
                <h6 className="text-light">Heavy Machines Sold</h6>
              </div>
            </div>

            <div className="col-md-3 col-sm-6 align-self-center">
              <div className="ltn__counterup-item">
                <div className="counter-icon mb-2">
                  <FaCashRegister size={28} className="ltn__secondary-color" />
                </div>
                <h1 className="mb-0">8,200+</h1>
                <h6 className="text-light">Monthly Site Visits</h6>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* COUNTER UP AREA END */}

      {/* Small Footer CTA */}
      <footer className="py-4 text-center">
        <div className="container">
          <p className="mb-1">
            Palanca Brokers — Trusted in Angola · © {new Date().getFullYear()}
          </p>
          <p className="small text-muted mb-0">
            Office: Luanda, Avenida de Marginal, Building 12 — Support:{" "}
            <FaPhoneAlt className="ltn__secondary-color" /> +244 927 383 249
          </p>
        </div>
      </footer>
    </div>
  );
}

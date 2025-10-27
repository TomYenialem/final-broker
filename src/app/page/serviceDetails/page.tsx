"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaHome, FaTractor, FaCarAlt, FaCity, FaHandshake } from "react-icons/fa";

export default function ServicesPage() {
  return (
    <div className="body-wrapper details">
      {/* Hero / Header Section */}
      <section
        className="ltn__breadcrumb-area text-left bg-overlay-white-30 bg-image"
        style={{
          backgroundImage: "url('/img/bg/14.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "120px 0",
        }}
      >
        <div className="container text-center text-white">
          <h1 className="display-4 fw-bold">Our Services</h1>
          <p className="lead mt-3">
            Discover premium brokerage services in Angola — connecting people with
            the best deals in real estate, vehicles, machinery, and land.
          </p>
          <div className="mt-4">
            <Link href="/" className="btn btn-outline-light rounded-pill px-4 text-dark">
              <FaHome className="me-2 text-danger" /> Back to Home
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold text-uppercase text-danger">About Palanca Brokers</h2>
            <p className="text-muted mx-auto" style={{ maxWidth: "700px" }}>
              Palanca Brokers is Angola’s trusted online marketplace for property and asset trading. 
              Whether you’re buying or selling land, homes, vehicles, or industrial machines — 
              we provide a transparent, fast, and secure platform that connects verified buyers 
              and sellers across the country.
            </p>
          </div>
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0">
              <Image
                src="/img/final.png"
                alt="About Palanca Brokers"
                width={600}
                height={400}
                className="img-fluid rounded-4 shadow"
              />
            </div>
            <div className="col-md-6">
              <h3 className="fw-semibold mb-3">Empowering Trade & Property Ownership</h3>
              <p>
                Our mission is to simplify the process of connecting property owners, 
                vehicle dealers, and equipment suppliers with potential buyers. 
                From farmland and city apartments to heavy construction machinery — 
                Palanca Brokers ensures every deal is seamless, reliable, and beneficial.
              </p>
              <ul className="list-unstyled mt-3">
                <li>✅ Verified listings and trusted sellers</li>
                <li>✅ Transparent communication & negotiation support</li>
                <li>✅ 24/7 availability and expert guidance</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services / Features Section */}
      <section className="ltn__feature-area section-bg-2 pt-115 pb-90" style={{ backgroundColor: "#f8f9fa" }}>
        <div className="container">
          <div className="text-center mb-5">
            <h6 className="text-secondary text-uppercase">Our Core Services</h6>
            <h1 className="fw-bold text-danger">Why Choose Palanca Brokers</h1>
            <p className="text-muted mt-3 mx-auto" style={{ maxWidth: "700px" }}>
              We deliver professional brokerage services tailored to the needs of Angola’s 
              growing real estate and equipment markets. Explore our key services below:
            </p>
          </div>
          <div className="row g-4 justify-content-center">
            {/* Service 1 - Land */}
            <div className="col-xl-3 col-md-6">
              <div className="card border-0 shadow-sm text-center p-4 h-100 hover-shadow transition rounded-4">
                <FaCity className="display-4 text-primary mb-3" />
                <h4 className="fw-semibold">Land Brokerage</h4>
                <p className="text-muted">
                  From agricultural plots to commercial zones, 
                  find and sell land across Angola with full documentation support.
                </p>
              </div>
            </div>

            {/* Service 2 - Houses */}
            <div className="col-xl-3 col-md-6">
              <div className="card border-0 shadow-sm text-center p-4 h-100 hover-shadow transition rounded-4">
                <FaHome className="display-4 text-success mb-3" />
                <h4 className="fw-semibold">Real Estate (Houses & Apartments)</h4>
                <p className="text-muted">
                  Explore luxurious homes, budget apartments, and investment-ready properties 
                  with professional guidance and verified ownership.
                </p>
              </div>
            </div>

            {/* Service 3 - Machines */}
            <div className="col-xl-3 col-md-6">
              <div className="card border-0 shadow-sm text-center p-4 h-100 hover-shadow transition rounded-4">
                <FaTractor className="display-4 text-warning mb-3" />
                <h4 className="fw-semibold">Industrial Machinery</h4>
                <p className="text-muted">
                  Buy or sell heavy-duty machinery — from construction to agriculture — 
                  all inspected and listed by trusted suppliers.
                </p>
              </div>
            </div>

            {/* Service 4 - Vehicles */}
            <div className="col-xl-3 col-md-6">
              <div className="card border-0 shadow-sm text-center p-4 h-100 hover-shadow transition rounded-4">
                <FaCarAlt className="display-4 text-danger mb-3" />
                <h4 className="fw-semibold">Automobile Brokerage</h4>
                <p className="text-muted">
                  Discover new and used cars, trucks, and motorcycles from verified dealers 
                  with transparent pricing and inspection reports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="call-to-action-area bg-dark text-center text-white py-5 mb-6"
        style={{
          backgroundImage: "url('/img/bg/13.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundBlendMode: "overlay",
        }}
      >
        <div className="container mb-5">
          <h2 className="fw-bold mb-3 text-light">We’re Always Ready to Help</h2>
          <p className="lead mb-4 text-light">
            Whether you have questions, listings, or deals — our experts are available 
            <strong> 24/7 </strong> to guide you.
          </p>
          <a href="#contact" className="btn btn-primary rounded-pill px-4 py-2 me-3">
            Contact Us
          </a>
          
          <Link href="/page/faq" className="btn btn-outline-light rounded-pill px-4 py-2">
            Visit FAQ
          </Link>
        </div>
      </section>
    </div>
  );
}

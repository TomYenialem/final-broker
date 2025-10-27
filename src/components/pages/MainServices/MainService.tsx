"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaCarSide,
  FaTractor,
  FaHome,
  FaLandmark,
  FaHandshake,
  FaFileContract,
} from "react-icons/fa";

export default function Service() {
  return (
    <>
    <section id="service">

      {/* ABOUT US AREA START */}
      <div className="ltn__about-us-area pb-115 ">
        <div className="container">
          <div className="row">
            {/* Image Section */}
            <div className="col-lg-5 align-self-center">
              <div className="about-us-img-wrap ltn__img-shape-left about-img-left">
                <Image
                  src="/img/broker.png"
                  alt="Palanca Brokers — About Us"
                  width={600}
                  height={500}
                  className="rounded-2xl"
                />
              </div>
            </div>

            {/* Content Section */}
            <div className="col-lg-7 align-self-center">
              <h1 className="section-subtitle section-subtitle-2 ltn__secondary-color">
                What We Do
              </h1>
              <div className="about-us-info-wrap">
                <div className="section-title-area ltn__section-title-2--- mb-20">
                  <h6 className="section-subtitle section-subtitle-2 ltn__secondary-color">
                    About Us
                  </h6>
                  <h1 className="section-title">
                    Your Trusted Marketplace for Land, Houses, Cars & Machines
                    <span>.</span>
                  </h1>
                  <p>
                    Palanca Brokers connects buyers and sellers across real
                    estate, vehicles, and industrial machinery. Whether you’re
                    looking to buy, sell, or lease — we provide a transparent,
                    efficient, and trusted platform to help you make confident
                    deals.
                  </p>
                </div>

                <div className="about-us-info-wrap-inner about-us-info-devide---">
                  <p>
                    Our goal is to simplify brokerage for everyone. With
                    verified listings, expert consultations, and end-to-end
                    transaction support, we make buying or selling land, houses,
                    cars, or machines seamless and secure.
                  </p>
                </div>

                <div className="btn-wrapper animated">
                  <Link
                    href="/page/serviceDetails"
                    className="theme-btn-1 btn btn-effect-1 text-uppercase"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* ABOUT US AREA END */}

      {/* SERVICE AREA START */}
      <div className="ltn__service-area section-bg-1 pt-115 pb-70">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title-area ltn__section-title-2--- text-center">
                <h6 className="section-subtitle section-subtitle-2 ltn__secondary-color">
                  Our Services
                </h6>
                <h1 className="section-title">Our Core Brokerage Services</h1>
              </div>
            </div>
          </div>

          <div className="row justify-content-center">
            {/* Land Brokerage */}
            <div className="col-lg-4 col-sm-6 col-12">
              <div className="ltn__feature-item ltn__feature-item-6 text-center bg-white box-shadow-1">
                <div className="ltn__feature-icon">
                  <span>
                    <FaLandmark size={40} />
                  </span>
                </div>
                <div className="ltn__feature-info">
                  <h3>
                    <a href="#">Land Brokerage</a>
                  </h3>
                  <p>
                    Explore verified land listings for sale or lease. From
                    farmland to commercial plots, we connect trusted buyers and
                    sellers.
                  </p>
                </div>
              </div>
            </div>

            {/* Real Estate Brokerage */}
            <div className="col-lg-4 col-sm-6 col-12">
              <div className="ltn__feature-item ltn__feature-item-6 text-center bg-white box-shadow-1">
                <div className="ltn__feature-icon">
                  <span>
                    <FaHome size={40} />
                  </span>
                </div>
                <div className="ltn__feature-info">
                  <h3>
                    <a href="#">Real Estate Brokerage</a>
                  </h3>
                  <p>
                    Find homes, apartments, or investment properties with
                    professional support from our trusted broker network.
                  </p>
                </div>
              </div>
            </div>

            {/* Car Brokerage */}
            <div className="col-lg-4 col-sm-6 col-12">
              <div className="ltn__feature-item ltn__feature-item-6 text-center bg-white box-shadow-1">
                <div className="ltn__feature-icon">
                  <span>
                    <FaCarSide size={40} />
                  </span>
                </div>
                <div className="ltn__feature-info">
                  <h3>
                    <a href="#">Car Brokerage</a>
                  </h3>
                  <p>
                    Buy or sell cars safely with complete transparency. We
                    handle everything from listing to secure transfer.
                  </p>
                </div>
              </div>
            </div>

            {/* Machine & Equipment Brokerage */}
            <div className="col-lg-4 col-sm-6 col-12">
              <div className="ltn__feature-item ltn__feature-item-6 text-center bg-white box-shadow-1">
                <div className="ltn__feature-icon">
                  <span>
                    <FaTractor size={40} />
                  </span>
                </div>
                <div className="ltn__feature-info">
                  <h3>
                    <a href="#">Machine & Equipment</a>
                  </h3>
                  <p>
                    Connect with verified sellers and buyers of industrial and
                    agricultural machines across all major sectors.
                  </p>
                </div>
              </div>
            </div>

            {/* Deal & Escrow Support */}
            <div className="col-lg-4 col-sm-6 col-12">
              <div className="ltn__feature-item ltn__feature-item-6 text-center bg-white box-shadow-1">
                <div className="ltn__feature-icon">
                  <span>
                    <FaFileContract size={40} />
                  </span>
                </div>
                <div className="ltn__feature-info">
                  <h3>
                    <a href="#">Contract & Escrow Services</a>
                  </h3>
                  <p>
                    We ensure all transactions are secure with verified
                    documentation and escrow support for peace of mind.
                  </p>
                </div>
              </div>
            </div>

            {/* Consulting */}
            <div className="col-lg-4 col-sm-6 col-12">
              <div className="ltn__feature-item ltn__feature-item-6 text-center bg-white box-shadow-1">
                <div className="ltn__feature-icon">
                  <span>
                    <FaHandshake size={40} />
                  </span>
                </div>
                <div className="ltn__feature-info">
                  <h3>
                    <a href="#">Broker Consultation</a>
                  </h3>
                  <p>
                    Get expert advice from our professional brokers to make
                    informed buying, selling, or investment decisions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* SERVICE AREA END */}
    </section>
    </>
  );
}

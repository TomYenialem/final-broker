"use client";

import React from "react";
import Image from "next/image";
import { FaCar, FaHome, FaTree, FaIndustry } from "react-icons/fa";

const AboutUs: React.FC = () => {
  return (
    <section style={{ marginTop: "50px" }} id="about">
      {/* ABOUT US AREA */}
      <div className="ltn__about-us-area pt-120--- pb-90 mt--30">
        <div className="container">
          <div className="row">
            {/* Left Image */}
            <div className="col-lg-6 align-self-center">
              <div className="about-us-img-wrap about-img-left">
                <Image
                  src="/img/others/shake.jpg"
                  alt="About Us Image"
                  width={600}
                  height={400}
                  className="img-fluid"
                />
                <div className="about-us-img-info about-us-img-info-2 about-us-img-info-3"></div>
              </div>
            </div>

            {/* Right Info */}
            <div className="col-lg-6 align-self-center">
              <div className="about-us-info-wrap">
                <div className="section-title-area ltn__section-title-2--- mb-20">
                  <h6 className="section-subtitle section-subtitle-2 ltn__secondary-color">
                    About Us
                  </h6>
                  <h1 className="section-title">
                    The Leading Broker App for Real Assets
                    <span>.</span>
                  </h1>
                  <p>
                    We provide seamless buying, selling, and renting solutions
                    for land, houses, cars, and machinery across multiple
                    regions. Our platform connects thousands of clients with
                    reliable brokers, ensuring transparent and fast
                    transactions.
                  </p>
                </div>

                {/* Feature List with shadowed icons */}
                <ul className="ltn__list-item-half clearfix">
                  <li className="d-flex align-items-center mb-3">
                    <FaHome
                      className="me-2 text-danger"
                      size={24}
                      style={{
                        boxShadow: "0px 2px 6px rgba(220,53,69,0.3)",
                        borderRadius: "6px",
                        padding: "4px",
                      }}
                    />
                    Residential Properties
                  </li>
                  <li className="d-flex align-items-center mb-3">
                    <FaTree
                      className="me-2 text-danger"
                      size={24}
                      style={{
                        boxShadow: "0px 2px 6px rgba(220,53,69,0.3)",
                        borderRadius: "6px",
                        padding: "4px",
                      }}
                    />
                    Land & Plots
                  </li>
                  <li className="d-flex align-items-center mb-3">
                    <FaCar
                      className="me-2 text-danger"
                      size={24}
                      style={{
                        boxShadow: "0px 2px 6px rgba(220,53,69,0.3)",
                        borderRadius: "6px",
                        padding: "4px",
                      }}
                    />
                    Cars & Vehicles
                  </li>
                  <li className="d-flex align-items-center mb-3">
                    <FaIndustry
                      className="me-2 text-danger"
                      size={24}
                      style={{
                        boxShadow: "0px 2px 6px rgba(220,53,69,0.3)",
                        borderRadius: "6px",
                        padding: "4px",
                      }}
                    />
                    Industrial Machines
                  </li>
                </ul>

                {/* Callout */}
                <div className="ltn__callout bg-overlay-theme-05 mt-30">
                  <p>
                    "Our mission is to connect buyers and sellers efficiently,
                    providing secure and transparent transactions for every
                    client."
                  </p>
                </div>

                {/* Button */}
                <div className="btn-wrapper animated mt-4">
                  <a href="/services" className="theme-btn-1 btn btn-effect-1">
                    OUR SERVICES
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;

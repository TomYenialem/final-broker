"use client";

import React from "react";
import Image from "next/image";

export default function ContactPage() {
  return (
    <div className="contact-page bg-light">
      {/* ===== HEADER TITLE AREA ===== */}
      <section
        className="contact-hero d-flex align-items-center justify-content-center text-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.1)), url('/img/bg/14.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          height: "60vh",
          position: "relative",
        }}
      >
        <div className="container position-relative">
          <h1 className="display-4 fw-bold contact-title mb-4">Get In Touch</h1>
          <p className="lead text-dark opacity-90">
            We're here to help and answer any questions you might have. Let's
            start a conversation.
          </p>
        </div>
      </section>

      {/* ===== CONTACT INFO SECTION ===== */}
      <section className="py-5 contact-info bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title fw-bold text-dark mb-3">
              Contact Information
            </h2>
            <p className="text-muted max-w-2xl mx-auto">
              Reach out to us through any of the following channels. We're
              always happy to help.
            </p>
          </div>

          <div className="row gy-4">
            {/* Email */}
            <div className="col-md-4">
              <div className="card text-center h-100 shadow-sm contact-card border-0">
                <div className="card-body p-4">
                  <div className="icon mb-3">
                    <div className="icon-wrapper bg-danger rounded-circle d-inline-flex align-items-center justify-content-center p-3">
                      <Image
                        src="/img/icons/10.png"
                        alt="Email Icon"
                        width={40}
                        height={40}
                        className="img-fluid icon-white"
                      />
                    </div>
                  </div>
                  <h5 className="card-title fw-bold mb-3 text-dark">
                    Email Address
                  </h5>
                  <p className="card-text text-muted lh-lg">
                    tsegayeweb@gmail.com <br />
                    support@tsegayeweb.com
                  </p>
                  <div className="mt-3">
                    <button className="btn btn-outline-danger btn-sm rounded-pill px-3">
                      Send Email
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="col-md-4">
              <div className="card text-center h-100 shadow-sm contact-card border-0">
                <div className="card-body p-4">
                  <div className="icon mb-3">
                    <div className="icon-wrapper bg-danger rounded-circle d-inline-flex align-items-center justify-content-center p-3">
                      <Image
                        src="/img/icons/11.png"
                        alt="Phone Icon"
                        width={40}
                        height={40}
                        className="img-fluid icon-white"
                      />
                    </div>
                  </div>
                  <h5 className="card-title fw-bold mb-3 text-dark">
                    Phone Number
                  </h5>
                  <p className="card-text text-muted lh-lg">
                    +244 927 383 429 <br />
                    +244 943 892 257
                  </p>
                  <div className="mt-3">
                    <button className="btn btn-outline-danger btn-sm rounded-pill px-3">
                      Call Now
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Office */}
            <div className="col-md-4">
              <div className="card text-center h-100 shadow-sm contact-card border-0">
                <div className="card-body p-4">
                  <div className="icon mb-3">
                    <div className="icon-wrapper bg-danger rounded-circle d-inline-flex align-items-center justify-content-center p-3">
                      <Image
                        src="/img/icons/12.png"
                        alt="Office Icon"
                        width={40}
                        height={40}
                        className="img-fluid icon-white"
                      />
                    </div>
                  </div>
                  <h5 className="card-title fw-bold mb-3 text-dark">
                    Office Address
                  </h5>
                  <p className="card-text text-muted lh-lg">
                    Luanda, Angola <br />
                    Central Africa
                  </p>
                  <div className="mt-3">
                    <button className="btn btn-outline-danger btn-sm rounded-pill px-3">
                      Get Directions
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .contact-hero {
          position: relative;
        }

        .contact-title {
          transition: all 0.3s ease-in-out;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
        }

        .contact-title:hover {
          color: #dc3545;
          transform: scale(1.02);
        }

        .contact-card {
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          border: none;
          border-radius: 20px;
          overflow: hidden;
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
        }

        .contact-card:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 15px 35px rgba(220, 53, 69, 0.15);
          border: 1px solid rgba(220, 53, 69, 0.1);
        }

        .contact-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #dc3545, #c82333, #a71e2a);
          transform: scaleX(0);
          transition: transform 0.3s ease;
        }

        .contact-card:hover::before {
          transform: scaleX(1);
        }

        .icon-wrapper {
          transition: all 0.3s ease;
          width: 80px;
          height: 80px;
          border: 2px solid transparent;
          background-color: #dc3545 !important;
        }

        .contact-card:hover .icon-wrapper {
          transform: scale(1.1) rotate(5deg);
          background-color: #c82333 !important;
          border-color: rgba(220, 53, 69, 0.3);
        }

        .icon-white {
          filter: brightness(0) invert(1) !important;
        }

        .max-w-2xl {
          max-width: 600px;
        }

        .form-control {
          border: 1px solid #e9ecef;
          transition: all 0.3s ease;
        }

        .form-control:focus {
          border-color: #dc3545;
          box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.1);
        }

        .btn {
          transition: all 0.3s ease;
        }

        .btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(220, 53, 69, 0.2);
          background-color: #dc3545;
          border-color: #dc3545;
          color: white;
        }

        .btn-outline-danger:hover {
          background-color: #dc3545;
          border-color: #dc3545;
          color: white;
        }
      `}</style>
    </div>
  );
}

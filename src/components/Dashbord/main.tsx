"use client";

import Link from "next/link";
import React from "react";
import {
  Users,
  UserPlus,
  Car,
  LandPlotIcon,
  Home,
  Settings,
} from "lucide-react";

export default function AdminPage() {
  const cards = [
    {
      title: "CARS",

      href: "/dashboard/listings/car",
      icon: <Car size={36} className="text-primary" />,
    },
    {
      title: "LANDS",

      href: "/dashboard/listings/land",
      icon: <LandPlotIcon size={36} className="text-success" />,
    },
    {
      title: "MACHINES",

      href: "/dashboard/listings/machine",
      icon: <Settings size={36} className="text-warning" />,
    },
    {
      title: "HOUSES",

      href: "/dashboard/listings/House",
      icon: <Home size={36} className="text-info" />,
    },
    {
      title: "ALL USERS",

      href: "/dashboard/listings/users",
      icon: <Users size={36} className="text-danger" />,
    },
    {
      title: "ADD CUSTOMER",

      href: "/admin/add_cushrefmers",
      icon: <UserPlus size={36} className="text-secondary" />,
    },
  ];

  const summary = [
    { label: "Total Listings", value: 550 },
    { label: "Total Cars", value: 120 },
    { label: "Total Lands", value: 85 },
    { label: "Total Houses", value: 45 },
    { label: "Total Users", value: 300 },
  ];

  return (
    <section className="admin-simple-dashboard container-fluid py-5">
      {/* Header */}
      <div className="mb-4 text-center">
        <h2 className="fw-bold text-dark mb-1">Admin Dashboard</h2>
        <p className="text-muted mb-0">
          Manage your admin sections easily and efficiently.
        </p>
      </div>

      {/* Summary Boxes */}
      <div className="row g-4 mb-5 justify-content-center">
        {summary.map((item, index) => (
          <div key={index} className="col-12 col-sm-6 col-md-4 col-lg-2-5">
            <div className="summary-card bg-white rounded p-4 text-center h-100">
              <h6 className="text-muted mb-2">{item.label}</h6>
              <h3 className="fw-bold text-primary mb-0">{item.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Cards Section */}
      <div className="row g-4">
        {cards.map((card, index) => (
          <div key={index} className="col-12 col-md-6 col-lg-4">
            <div className="simple-card bg-dark shadow-sm rounded p-4 h-100 d-flex flex-column justify-content-between hover-up box-admin text-white">
              <Link
                href={card.href}
                className="text-light fw-semibold small mt-auto"
              >
              <div className="d-flex align-items-center justify-content-between mb-3">
                <div>
             
                  <h5 className="fw-semibold text-light mb-0">{card.title}</h5>
                </div>
                {card.icon}
              </div>
                See more +
              </Link>
            </div>
          </div>
        ))}
      </div>

    
    </section>
  );
}

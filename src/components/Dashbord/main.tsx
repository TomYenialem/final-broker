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
  Loader2,
} from "lucide-react";
import { useDashboardStats } from "@/hooks/useDashboardStats";

export default function AdminPage() {
  const { data: stats, isLoading, error } = useDashboardStats();

  const cards = [
    {
      title: "CARS",
      count: stats?.byCategory.CAR.total || 0,
      active: stats?.byCategory.CAR.active || 0,
      href: "/dashboard/listings/car",
      icon: <Car size={36} className="text-primary" />,
    },
    {
      title: "LANDS",
      count: stats?.byCategory.LAND.total || 0,
      active: stats?.byCategory.LAND.active || 0,
      href: "/dashboard/listings/land",
      icon: <LandPlotIcon size={36} className="text-success" />,
    },
    {
      title: "MACHINES",
      count: stats?.byCategory.MACHINE.total || 0,
      active: stats?.byCategory.MACHINE.active || 0,
      href: "/dashboard/listings/machine",
      icon: <Settings size={36} className="text-warning" />,
    },
    {
      title: "HOUSES",
      count: stats?.byCategory.HOUSE.total || 0,
      active: stats?.byCategory.HOUSE.active || 0,
      href: "/dashboard/listings/House",
      icon: <Home size={36} className="text-info" />,
    },
    {
      title: "ALL USERS",
      count: stats?.users.total || 0,
      active: stats?.users.regularUsers || 0,
      href: "/dashboard/listings/users",
      icon: <Users size={36} className="text-danger" />,
    },
    {
      title: "ADD CUSTOMER",
      count: 0,
      active: 0,
      href: "/admin/add_cushrefmers",
      icon: <UserPlus size={36} className="text-secondary" />,
    },
  ];

  const summary = [
    {
      label: "Total Listings",
      value: stats?.listings.total || 0,
      color: "primary",
    },
    {
      label: "Active Listings",
      value: stats?.listings.active || 0,
      color: "success",
    },
    {
      label: "Total Cars",
      value: stats?.byCategory.CAR.total || 0,
      color: "info",
    },
    {
      label: "Total Houses",
      value: stats?.byCategory.HOUSE.total || 0,
      color: "warning",
    },
    {
      label: "Total Lands",
      value: stats?.byCategory.LAND.total || 0,
      color: "secondary",
    },
    {
      label: "Total Machines",
      value: stats?.byCategory.MACHINE.total || 0,
      color: "dark",
    },
    { label: "Total Users", value: stats?.users.total || 0, color: "danger" },
    {
      label: "Featured Listings",
      value: stats?.listings.featured || 0,
      color: "primary",
    },
  ];

  // Loading state
  if (isLoading) {
    return (
      <section className="admin-simple-dashboard container-fluid py-5">
        <div className="text-center">
          <Loader2 className="animate-spin mx-auto mb-3" size={48} />
          <h3 className="text-muted">Loading Dashboard Statistics...</h3>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className="admin-simple-dashboard container-fluid py-5">
        <div className="alert alert-danger text-center">
          <h4>Error Loading Dashboard</h4>
          <p>
            {error instanceof Error
              ? error.message
              : "Failed to load dashboard statistics"}
          </p>
          <button
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      </section>
    );
  }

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
          <div key={index} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="summary-card bg-white rounded p-4 text-center h-100 shadow-sm">
              <h6 className="text-muted mb-2">{item.label}</h6>
              <h3 className={`fw-bold text-${item.color} mb-0`}>
                {item.value}
              </h3>
            </div>
          </div>
        ))}
      </div>

      {/* Cards Section */}
      <div className="row g-4">
        {cards.map((card, index) => (
          <div key={index} className="col-12 col-md-6 col-lg-4">
            <div className="simple-card bg-dark shadow-sm rounded p-4 h-100 d-flex flex-column justify-content-between hover-up box-admin text-white">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <div>
                  <h5 className="fw-semibold text-light mb-1">{card.title}</h5>
                  <div className="small text-light">
                    <span className="badge bg-light text-dark me-2">
                      Total: {card.count}
                    </span>
                    {card.title !== "ADD CUSTOMER" && (
                      <span className="badge bg-success">
                        Active: {card.active}
                      </span>
                    )}
                  </div>
                </div>
                {card.icon}
              </div>
              <Link
                href={card.href}
                className="text-light fw-semibold small mt-auto"
              >
                See more +
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Listings Section */}
      {stats?.recentListings && stats.recentListings.length > 0 && (
        <div className="mt-5">
          <h4 className="fw-bold text-dark mb-3">Recent Listings</h4>
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Owner</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentListings.map((listing) => (
                  <tr key={listing.id}>
                    <td>{listing.title}</td>
                    <td>
                      <span className="badge bg-primary">
                        {listing.category}
                      </span>
                    </td>
                    <td>
                      {listing.price.toLocaleString()} {listing.currency}
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          listing.status === "ACTIVE"
                            ? "bg-success"
                            : listing.status === "SOLD"
                            ? "bg-danger"
                            : "bg-warning"
                        }`}
                      >
                        {listing.status}
                      </span>
                      {listing.isFeatured && (
                        <span className="badge bg-warning ms-1">Featured</span>
                      )}
                    </td>
                    <td>
                      {listing.user
                        ? `${listing.user.firstName} ${listing.user.lastName}`
                        : "N/A"}
                    </td>
                    <td>{new Date(listing.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}

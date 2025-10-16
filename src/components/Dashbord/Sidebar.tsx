"use client";

import React from "react";
import Link from "next/link";
import { useLogout } from "@/hooks/useAuth";
import {
  Car,
  Home,
  User,
  Settings,
  Building2,
  Wrench,
  LayoutDashboard,
  LogOut, // ✅ Import logout icon
} from "lucide-react";

export default function AdminMenu() {
  const logoutMutation = useLogout();

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <div className="admin-sidebar bg-dark text-light vh-100 p-3">
      <div className="sidebar-content">
        <h4 className="text-center text-light mt-3 mb-4 fw-bold">
          Admin Panel
        </h4>

        <div className="list-group">
          <Link
            href="/dashboard"
            className="list-group-item list-group-item-action"
          >
            <LayoutDashboard className="me-2 text-primary" size={20} />
            Dashboard
          </Link>

          <Link
            href="/dashboard/addlisting"
            className="list-group-item list-group-item-action"
          >
            <Wrench className="me-2 text-secondary" size={20} />
            Add Listings
          </Link>

          <Link
            href="/dashboard/listings/car"
            className="list-group-item list-group-item-action"
          >
            <Car className="me-2 text-success" size={20} />
            Cars
          </Link>

          <Link
            href="/dashboard/listings/land"
            className="list-group-item list-group-item-action"
          >
            <Building2 className="me-2 text-warning" size={20} />
            Land
          </Link>

          <Link
            href="/dashboard/listings/house"
            className="list-group-item list-group-item-action"
          >
            <Home className="me-2 text-danger" size={20} />
            Houses
          </Link>

          <Link
            href="/dashboard/listings/user"
            className="list-group-item list-group-item-action"
          >
            <User className="me-2 text-info" size={20} />
            Users
          </Link>

          <Link
            href="/dashboard/listings/machine"
            className="list-group-item list-group-item-action"
          >
            <Settings className="me-2 text-light" size={20} />
       Machines
          </Link>

          {/* ✅ Logout button */}
          <button
            onClick={handleLogout}
            className="list-group-item list-group-item-action text-start border-0 bg-transparent text-danger mt-3 d-flex align-items-center"
          >
            <LogOut className="me-2 text-danger" size={20} />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

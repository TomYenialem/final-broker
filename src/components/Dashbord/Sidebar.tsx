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
  LogOut,
  X,
} from "lucide-react";
import { FaHome } from "react-icons/fa";

interface AdminMenuProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function AdminMenu({ isOpen, onToggle }: AdminMenuProps) {
  const logoutMutation = useLogout();

  
  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <>
      {/* Sidebar (no overlay now) */}
      <div
        className={`admin-sidebar p-2 bg-dark text-light ${
          isOpen ? "open" : ""
        }`}
      >
        <Link href={"/"} className="text-decoration-none">
          <span className="text-danger d-flex align-items-center mb-3">
            <FaHome size={24} className="me-2" />
            <span className="fw-bold text-light">
              PALANCA <small className="text-secondary">Brokers</small>
            </span>
          </span>
        </Link>

        {/* Close button for mobile */}
        <button
          onClick={onToggle}
          className="btn btn-link text-light d-lg-none position-absolute"
          style={{ top: "10px", right: "10px", zIndex: 1051 }}
        >
          <X size={24} />
        </button>

        <div className="sidebar-content p-2">
          <h4 className="px-3 text-light fw-bold mb-3">Admin Panel</h4>

          <div className="list-group">
            <Link
              href="/dashboard"
              className="list-group-item list-group-item-action bg-transparent text-light border-0 rounded mb-1"
              onClick={() => window.innerWidth < 992 && onToggle()}
            >
              <LayoutDashboard className="me-2 text-primary" size={20} />
              Dashboard
            </Link>

            <Link
              href="/dashboard/addlisting"
              className="list-group-item list-group-item-action bg-transparent text-light border-0 rounded mb-1"
              onClick={() => window.innerWidth < 992 && onToggle()}
            >
              <Wrench className="me-2 text-secondary" size={20} />
              Add Listings
            </Link>

            <Link
              href="/dashboard/listings/car"
              className="list-group-item list-group-item-action bg-transparent text-light border-0 rounded mb-1"
              onClick={() => window.innerWidth < 992 && onToggle()}
            >
              <Car className="me-2 text-success" size={20} />
              Cars
            </Link>

            <Link
              href="/dashboard/listings/land"
              className="list-group-item list-group-item-action bg-transparent text-light border-0 rounded mb-1"
              onClick={() => window.innerWidth < 992 && onToggle()}
            >
              <Building2 className="me-2 text-warning" size={20} />
              Land
            </Link>

            <Link
              href="/dashboard/listings/house"
              className="list-group-item list-group-item-action bg-transparent text-light border-0 rounded mb-1"
              onClick={() => window.innerWidth < 992 && onToggle()}
            >
              <Home className="me-2 text-danger" size={20} />
              Houses
            </Link>

            <Link
              href="/dashboard/listings/user"
              className="list-group-item list-group-item-action bg-transparent text-light border-0 rounded mb-1"
              onClick={() => window.innerWidth < 992 && onToggle()}
            >
              <User className="me-2 text-info" size={20} />
              Users
            </Link>

            <Link
              href="/dashboard/listings/machine"
              className="list-group-item list-group-item-action bg-transparent text-light border-0 rounded mb-1"
              onClick={() => window.innerWidth < 992 && onToggle()}
            >
              <Settings className="me-2 text-light" size={20} />
              Machines
            </Link>

            {/* Logout button */}
            <button
              onClick={handleLogout}
              className="list-group-item list-group-item-action bg-transparent text-danger border-0 rounded mt-3 d-flex align-items-center w-100"
            >
              <LogOut className="me-2 text-danger" size={20} />
              Logout
            </button>
          </div>
        </div>

        {/* Sidebar styles */}
        <style jsx>{`
          .admin-sidebar {
            position: fixed;
            top: 0;
            left: 0;
            height: 100vh;
            width: 280px;
            transform: ${isOpen ? "translateX(0)" : "translateX(-100%)"};
            transition: transform 0.35s ease;
            z-index: 1065;
            background-color: #212529;
            box-shadow: none; /* no shadow or dim effect */
            overflow-y: auto;
          }

          .list-group-item:hover {
            background-color: rgba(255, 255, 255, 0.1) !important;
          }

          @media (min-width: 992px) {
            .admin-sidebar {
              transform: translateX(0);
              padding-top:100px;
            }
          }
        `}</style>
      </div>
    </>
  );
}

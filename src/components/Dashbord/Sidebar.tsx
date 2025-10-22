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
  Menu,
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
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="sidebar-overlay d-lg-none"
          onClick={onToggle}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: 1055,
          }}
        />
      )}

      {/* Sidebar */}
      <div
      
        className={`admin-sidebar bg-dark text-light ${isOpen ? "open" : ""}`}
      >
       <Link href={'/'}>
       <span className="text-primary p-3">
        <FaHome/>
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

        <div className="sidebar-content  ">
          <h4 className="text-center text-light fw-bold">
            Admin Panel
          </h4>

          <div className="list-group">
            <Link
              href="/dashboard"
              className="list-group-item list-group-item-action bg-transparent text-light border-0 rounded mb-1"
              onClick={() => window.innerWidth < 992 && onToggle()}
            >
              <LayoutDashboard className="me-2 text-primary" size={20} />
              <span>Dashboard</span>
            </Link>

            <Link
              href="/dashboard/addlisting"
              className="list-group-item list-group-item-action bg-transparent text-light border-0 rounded mb-1"
              onClick={() => window.innerWidth < 992 && onToggle()}
            >
              <Wrench className="me-2 text-secondary" size={20} />
              <span>Add Listings</span>
            </Link>

            <Link
              href="/dashboard/listings/car"
              className="list-group-item list-group-item-action bg-transparent text-light border-0 rounded mb-1"
              onClick={() => window.innerWidth < 992 && onToggle()}
            >
              <Car className="me-2 text-success" size={20} />
              <span>Cars</span>
            </Link>

            <Link
              href="/dashboard/listings/land"
              className="list-group-item list-group-item-action bg-transparent text-light border-0 rounded mb-1"
              onClick={() => window.innerWidth < 992 && onToggle()}
            >
              <Building2 className="me-2 text-warning" size={20} />
              <span>Land</span>
            </Link>

            <Link
              href="/dashboard/listings/house"
              className="list-group-item list-group-item-action bg-transparent text-light border-0 rounded mb-1"
              onClick={() => window.innerWidth < 992 && onToggle()}
            >
              <Home className="me-2 text-danger" size={20} />
              <span>Houses</span>
            </Link>

            <Link
              href="/dashboard/listings/user"
              className="list-group-item list-group-item-action bg-transparent text-light border-0 rounded mb-1"
              onClick={() => window.innerWidth < 992 && onToggle()}
            >
              <User className="me-2 text-info" size={20} />
              <span>Users</span>
            </Link>

            <Link
              href="/dashboard/listings/machine"
              className="list-group-item list-group-item-action bg-transparent text-light border-0 rounded mb-1"
              onClick={() => window.innerWidth < 992 && onToggle()}
            >
              <Settings className="me-2 text-light" size={20} />
              <span>Machines</span>
            </Link>

            {/* Logout button */}
            <button
              onClick={handleLogout}
              className="list-group-item list-group-item-action bg-transparent text-danger border-0 rounded mt-3 d-flex align-items-center w-100"
            >
              <LogOut className="me-2 text-danger" size={20} />
              <span>Logout</span>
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
            transition: transform 0.3s ease-in-out;
            z-index: 1050;
            
            box-shadow: ${isOpen ? "2px 0 8px rgba(0,0,0,0.2)" : "none"};
            scrollbar-width: thin;
            scrollbar-color: #6c757d #343a40;
          }

          .admin-sidebar::-webkit-scrollbar {
            width: 8px;
          }

          .admin-sidebar::-webkit-scrollbar-track {
            background: #343a40;
          }

          .admin-sidebar::-webkit-scrollbar-thumb {
            background: #6c757d;
            border-radius: 4px;
          }

          .list-group-item:hover {
            background-color: rgba(255, 255, 255, 0.1) !important;
          }

          /* On large screens, sidebar is always visible when open */
          @media (min-width: 992px) {
            .admin-sidebar {
              transform: ${isOpen ? "translateX(0)" : "translateX(-100%)"};
              box-shadow: none;
            }
          }

          /* On mobile, sidebar has higher z-index to appear above header */
          @media (max-width: 991px) {
            .admin-sidebar {
              z-index: 1060;
            }
          }
        `}</style>
      </div>
    </>
  );
}

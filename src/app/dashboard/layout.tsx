"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Dashbord/Sidebar";
import { Menu } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Initialize sidebar state based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 992) {
        setIsSidebarOpen(true);
      } else {
        setIsSidebarOpen(false);
      }
    };

    // Set initial state
    handleResize();

    // Add event listener
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="admin-dashboard-container">
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} />

      {/* Main Content Area */}
      <div
        className="dashboard-main-content"
        style={{
          marginLeft:
            typeof window !== "undefined" && window.innerWidth >= 992 && isSidebarOpen
              ? "280px"
              : "0",
          transition: "margin-left 0.3s ease-in-out",
          minHeight: "100vh",
          width: "100%",
        }}
      >
        {/* Header with Toggle Button */}
        <div
          className="dashboard-header bg-white shadow-sm"
          style={{
            position: "sticky",
            top: 0,
            zIndex: 1020,
            padding: "1rem 1.5rem",
            borderBottom: "1px solid #dee2e6",
          }}
        >
          <div className="d-flex align-items-center">
            <button
              onClick={toggleSidebar}
              className="btn btn-link text-dark p-0 me-3"
              style={{ border: "none" }}
              aria-label="Toggle sidebar"
            >
              <Menu size={24} />
            </button>
            <h5 className="mb-0 text-dark">Admin Dashboard</h5>
          </div>
        </div>

        {/* Page Content */}
        <div className="dashboard-content p-4">{children}</div>
      </div>

      {/* Global Styles */}
      <style jsx global>{`
        .admin-dashboard-container {
          min-height: 100vh;
          background-color: #f8f9fa;
        }

        .dashboard-main-content {
          position: relative;
        }

        .dashboard-header {
          background: linear-gradient(to right, #ffffff, #f8f9fa);
        }

        .dashboard-content {
          padding-top: 2rem !important;
        }

        /* Smooth transitions */
        .dashboard-main-content {
          transition: margin-left 0.3s ease-in-out;
        }

        /* Prevent body scroll when sidebar is open on mobile */
        @media (max-width: 991px) {
          body.sidebar-open {
            overflow: hidden;
          }
        }

        /* Desktop: Always show sidebar above content when open */
        @media (min-width: 992px) {
          .dashboard-main-content {
            margin-left: ${isSidebarOpen ? "280px" : "0"} !important;
          }
        }
      `}</style>
    </div>
  );
}

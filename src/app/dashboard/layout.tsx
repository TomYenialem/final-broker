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
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const desktop = window.innerWidth >= 992;
      setIsDesktop(desktop);
      setIsSidebarOpen(desktop); // default open on desktop
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Dynamic width based on sidebar state
  const getMainContentWidth = () => {
    if (!isDesktop) return "100%"; // mobile: full width
    return isSidebarOpen ? "calc(100% - 280px)" : "100%"; // desktop: adjust if sidebar open
  };

  return (
    <div className="admin-dashboard-container">
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} />

      {/* Main Content */}
      <div
        className="dashboard-main-content"
        style={{
          marginLeft: isDesktop && isSidebarOpen ? "280px" : "0",
          width: getMainContentWidth(),
          transition: "all 0.3s ease-in-out",
          minHeight: "100vh",
        }}
      >
        {/* Header */}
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
              aria-label="Toggle sidebar"
            >
              <Menu size={24} />
            </button>
            <h5 className="mb-0 text-dark">Admin Dashboard</h5>
          </div>
        </div>

        {/* Page Content */}
        <div className="dashboard-content p-0">{children}</div>
      </div>

      <style jsx global>{`
        .admin-dashboard-container {
          min-height: 100vh;
          background-color: #f8f9fa;
        }
        .dashboard-header {
          background: linear-gradient(to right, #ffffff, #f8f9fa);
        }
        .dashboard-content {
          padding-top: 2rem !important;
        }
        @media (max-width: 991px) {
          body.sidebar-open {
            overflow: hidden;
          }
        }
      `}</style>
    </div>
  );
}

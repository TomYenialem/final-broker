"use client";

import Sidebar from "@/components/Dashbord/Sidebar";
import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container-fluid admin-pages">
      <div className="row flex-nowrap">
        {/* Sidebar */}
        <div className="col-12 col-md-4 col-lg-3 col-xl-2 sidebar p-3">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="col main-content p-4">{children}</div>
      </div>

   
    </div>
  );
}

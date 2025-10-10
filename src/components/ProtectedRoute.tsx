"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useIsAuthenticated } from "@/hooks/useAuth";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter();
  const { isAuthenticated, hasHydrated } = useIsAuthenticated();

  useEffect(() => {
    // Only redirect after hydration is complete
    if (hasHydrated && !isAuthenticated) {
      router.push("/auth/login");
    }
  }, [isAuthenticated, hasHydrated, router]);

  // Show loading while hydrating or checking authentication
  if (!hasHydrated || !isAuthenticated) {
    return (
      <div className="container">
        <div className="row">
          <div className="col-12 text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="sr-only">Loading...</span>
            </div>
            <p className="mt-3">
              {!hasHydrated ? "Loading..." : "Checking authentication..."}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}


















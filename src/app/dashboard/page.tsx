"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Head from "next/head";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useAllListings, useDeleteListing } from "@/hooks/useListings";
import toast from "react-hot-toast";
import { FaSpinner } from "react-icons/fa";

export default function DashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("my-properties");
  const [page, setPage] = useState(1);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [listingToDelete, setListingToDelete] = useState<{
    id: string;
    category: string;
    title: string;
  } | null>(null);

  const limit = 10;

  // Fetch listings
  const { data, isLoading, error, refetch } = useAllListings({
    page,
    limit,
    category: categoryFilter || undefined,
    status: statusFilter || undefined,
    search: searchQuery || undefined,
  });

  const deleteMutation = useDeleteListing();

  const handleDeleteClick = (id: string, category: string, title: string) => {
    setListingToDelete({ id, category, title });
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = () => {
    if (!listingToDelete) return;

    deleteMutation.mutate(
      {
        id: listingToDelete.id,
        category: listingToDelete.category,
      },
      {
        onSuccess: () => {
          toast.success("Listing deleted successfully!");
          setShowDeleteModal(false);
          setListingToDelete(null);
          refetch();
        },
        onError: (error: any) => {
          toast.error(
            error?.response?.data?.message || "Failed to delete listing"
          );
        },
      }
    );
  };

  const handleEditClick = (listing: any) => {
    const category = listing.category.toLowerCase();
    router.push(`/dashboard/edit/${category}/${listing.id}`);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatPrice = (price: number, currency: string) => {
    return `${currency} ${price.toLocaleString()}`;
  };

  const getImageUrl = (images: string[]) => {
    if (images && images.length > 0) {
      // Check if it's a full URL or relative path
      const imageUrl = images[0];
      if (imageUrl.startsWith("http")) {
        return imageUrl;
      }
      // Backend serves files at base URL (without /api), images start with /uploads/
      const backendBaseUrl = (
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"
      ).replace("/api", "");
      return `${backendBaseUrl}${imageUrl}`;
    }
    return "/img/product-3/1.jpg"; // Default fallback image
  };

  const getCategoryBadgeColor = (category: string) => {
    const colors: Record<string, string> = {
      CAR: "badge-primary",
      HOUSE: "badge-success",
      LAND: "badge-warning",
      MACHINE: "badge-info",
    };
    return colors[category] || "badge-secondary";
  };

  const getStatusBadgeColor = (status: string) => {
    const colors: Record<string, string> = {
      ACTIVE: "badge-success",
      SOLD: "badge-danger",
      PENDING: "badge-warning",
      EXPIRED: "badge-secondary",
    };
    return colors[status] || "badge-secondary";
  };

  return (
    <ProtectedRoute>
      <>
        <Head>
          <title>Admin Dashboard - Broker App</title>
          <meta
            name="description"
            content="Admin dashboard for managing listings"
          />
        </Head>

        <div className="body-wrapper">
          {/* BREADCRUMB AREA START */}
          <div
            className="ltn__breadcrumb-area text-left bg-overlay-white-30 bg-image"
            data-bs-bg="img/bg/14.jpg"
          >
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="ltn__breadcrumb-inner">
                    <h1 className="page-title">Admin Dashboard</h1>
                    <div className="ltn__breadcrumb-list">
                      <ul>
                        <li>
                          <Link href="/">
                            <span className="ltn__secondary-color">
                              <i className="flaticon-home-2"></i>
                            </span>{" "}
                            Home
                          </Link>
                        </li>
                        <li>Dashboard</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* BREADCRUMB AREA END */}

          {/* DASHBOARD AREA START */}
          <div className="liton__wishlist-area pb-70">
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="ltn__product-tab-area">
                    <div className="container">
                      <div className="row">
                        {/* Sidebar */}
                        <div className="col-lg-3">
                          <div className="ltn__tab-menu-list mb-50">
                            <div className="nav flex-column">
                              <a
                                className={`${
                                  activeTab === "dashboard" ? "active show" : ""
                                }`}
                                onClick={() => setActiveTab("dashboard")}
                                style={{ cursor: "pointer" }}
                              >
                                Dashboard <i className="fas fa-home"></i>
                              </a>
                              <a
                                className={`${
                                  activeTab === "my-properties"
                                    ? "active show"
                                    : ""
                                }`}
                                onClick={() => setActiveTab("my-properties")}
                                style={{ cursor: "pointer" }}
                              >
                                All Listings{" "}
                                <i className="fa-solid fa-list"></i>
                              </a>
                              <Link href="/AddListing">
                                Add Listing <i className="fa-solid fa-plus"></i>
                              </Link>
                            </div>
                          </div>
                        </div>

                        {/* Main Content */}
                        <div className="col-lg-9">
                          <div className="tab-content">
                            {/* Dashboard Tab */}
                            {activeTab === "dashboard" && (
                              <div className="tab-pane fade active show">
                                <div className="ltn__myaccount-tab-content-inner">
                                  <p>
                                    <strong>Welcome to Admin Dashboard</strong>
                                  </p>
                                  <p>
                                    From your dashboard you can manage your
                                    listings, view statistics, and control all
                                    properties across different categories.
                                  </p>
                                  <div className="row mt-4">
                                    <div className="col-md-3">
                                      <div className="card text-center p-3">
                                        <h4>{data?.meta.total || 0}</h4>
                                        <p>Total Listings</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            )}

                            {/* My Properties Tab */}
                            {activeTab === "my-properties" && (
                              <div className="tab-pane fade active show">
                                <div className="ltn__myaccount-tab-content-inner">
                                  {/* Filters */}
                                  <div className="row mb-4">
                                    <div className="col-md-3">
                                      <div className="input-item">
                                        <select
                                          className="nice-select"
                                          value={categoryFilter}
                                          onChange={(e) => {
                                            setCategoryFilter(e.target.value);
                                            setPage(1);
                                          }}
                                        >
                                          <option value="">
                                            All Categories
                                          </option>
                                          <option value="CAR">Cars</option>
                                          <option value="HOUSE">Houses</option>
                                          <option value="LAND">Land</option>
                                          <option value="MACHINE">
                                            Machines
                                          </option>
                                        </select>
                                      </div>
                                    </div>
                                    <div className="col-md-3">
                                      <div className="input-item">
                                        <select
                                          className="nice-select"
                                          value={statusFilter}
                                          onChange={(e) => {
                                            setStatusFilter(e.target.value);
                                            setPage(1);
                                          }}
                                        >
                                          <option value="">All Status</option>
                                          <option value="ACTIVE">Active</option>
                                          <option value="SOLD">Sold</option>
                                          <option value="PENDING">
                                            Pending
                                          </option>
                                          <option value="EXPIRED">
                                            Expired
                                          </option>
                                        </select>
                                      </div>
                                    </div>
                                    <div className="col-md-6">
                                      <div className="input-item input-item-textarea ltn__custom-icon">
                                        <input
                                          type="text"
                                          placeholder="Search listings..."
                                          value={searchQuery}
                                          onChange={(e) =>
                                            setSearchQuery(e.target.value)
                                          }
                                          onKeyPress={(e) => {
                                            if (e.key === "Enter") {
                                              setPage(1);
                                            }
                                          }}
                                        />
                                      </div>
                                    </div>
                                  </div>

                                  {/* Add New Button */}
                                  <div className="mb-3 text-end">
                                    <Link
                                      href="/AddListing"
                                      className="btn theme-btn-1 btn-effect-1 text-uppercase"
                                    >
                                      <i className="fas fa-plus"></i> Add New
                                      Listing
                                    </Link>
                                  </div>

                                  {/* Listings Table */}
                                  {isLoading ? (
                                    <div className="text-center py-5">
                                      <FaSpinner
                                        className="spinner"
                                        size={40}
                                      />
                                      <p className="mt-3">
                                        Loading listings...
                                      </p>
                                    </div>
                                  ) : error ? (
                                    <div className="alert alert-danger">
                                      <strong>Error loading listings:</strong>
                                      <br />
                                      {error instanceof Error
                                        ? error.message
                                        : "An error occurred. Please check if you're logged in as ADMIN and try again."}
                                      <br />
                                      <small>
                                        Check browser console for more details.
                                      </small>
                                    </div>
                                  ) : data && data.data.length > 0 ? (
                                    <>
                                      <div className="ltn__my-properties-table table-responsive">
                                        <table className="table">
                                          <thead>
                                            <tr>
                                              <th scope="col">Image</th>
                                              <th scope="col">
                                                Property Details
                                              </th>
                                              <th scope="col">Category</th>
                                              <th scope="col">Price</th>
                                              <th scope="col">Status</th>
                                              <th scope="col">Date Added</th>
                                              <th scope="col">Actions</th>
                                              <th scope="col">Delete</th>
                                            </tr>
                                          </thead>
                                          <tbody>
                                            {data.data.map((listing) => (
                                              <tr key={listing.id}>
                                                <td className="ltn__my-properties-img">
                                                  <img
                                                    src={getImageUrl(
                                                      listing.images
                                                    )}
                                                    alt={listing.title}
                                                    style={{
                                                      width: "80px",
                                                      height: "80px",
                                                      objectFit: "cover",
                                                    }}
                                                  />
                                                </td>
                                                <td>
                                                  <div className="ltn__my-properties-info">
                                                    <h6 className="mb-10">
                                                      <a href="#">
                                                        {listing.title}
                                                      </a>
                                                    </h6>
                                                    <small>
                                                      <i className="icon-placeholder"></i>{" "}
                                                      {listing.province}
                                                      {listing.municipality &&
                                                        `, ${listing.municipality}`}
                                                    </small>
                                                  </div>
                                                </td>
                                                <td>
                                                  <span
                                                    className={`badge ${getCategoryBadgeColor(
                                                      listing.category
                                                    )}`}
                                                  >
                                                    {listing.category}
                                                  </span>
                                                </td>
                                                <td>
                                                  {formatPrice(
                                                    listing.price,
                                                    listing.currency
                                                  )}
                                                </td>
                                                <td>
                                                  <span
                                                    className={`badge ${getStatusBadgeColor(
                                                      listing.status
                                                    )}`}
                                                  >
                                                    {listing.status}
                                                  </span>
                                                </td>
                                                <td>
                                                  {formatDate(
                                                    listing.createdAt
                                                  )}
                                                </td>
                                                <td>
                                                  <a
                                                    href="#"
                                                    onClick={(e) => {
                                                      e.preventDefault();
                                                      handleEditClick(listing);
                                                    }}
                                                  >
                                                    Edit
                                                  </a>
                                                </td>
                                                <td>
                                                  <a
                                                    href="#"
                                                    onClick={(e) => {
                                                      e.preventDefault();
                                                      handleDeleteClick(
                                                        listing.id,
                                                        listing.category,
                                                        listing.title
                                                      );
                                                    }}
                                                  >
                                                    <i className="fa-solid fa-trash-can"></i>
                                                  </a>
                                                </td>
                                              </tr>
                                            ))}
                                          </tbody>
                                        </table>
                                      </div>

                                      {/* Pagination */}
                                      <div className="ltn__pagination-area text-center">
                                        <div className="ltn__pagination">
                                          <ul>
                                            <li>
                                              <a
                                                href="#"
                                                onClick={(e) => {
                                                  e.preventDefault();
                                                  if (page > 1)
                                                    setPage(page - 1);
                                                }}
                                                className={
                                                  page === 1 ? "disabled" : ""
                                                }
                                              >
                                                <i className="fas fa-angle-double-left"></i>
                                              </a>
                                            </li>
                                            {Array.from(
                                              { length: data.meta.totalPages },
                                              (_, i) => i + 1
                                            ).map((pageNum) => (
                                              <li key={pageNum}>
                                                <a
                                                  href="#"
                                                  onClick={(e) => {
                                                    e.preventDefault();
                                                    setPage(pageNum);
                                                  }}
                                                  className={
                                                    page === pageNum
                                                      ? "active"
                                                      : ""
                                                  }
                                                >
                                                  {pageNum}
                                                </a>
                                              </li>
                                            ))}
                                            <li>
                                              <a
                                                href="#"
                                                onClick={(e) => {
                                                  e.preventDefault();
                                                  if (
                                                    page < data.meta.totalPages
                                                  )
                                                    setPage(page + 1);
                                                }}
                                                className={
                                                  page === data.meta.totalPages
                                                    ? "disabled"
                                                    : ""
                                                }
                                              >
                                                <i className="fas fa-angle-double-right"></i>
                                              </a>
                                            </li>
                                          </ul>
                                        </div>
                                      </div>
                                    </>
                                  ) : (
                                    <div className="text-center py-5">
                                      <p>No listings found.</p>
                                      <Link
                                        href="/AddListing"
                                        className="btn theme-btn-1 btn-effect-1 text-uppercase mt-3"
                                      >
                                        Add Your First Listing
                                      </Link>
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* DASHBOARD AREA END */}

          {/* DELETE CONFIRMATION MODAL */}
          {showDeleteModal && (
            <div
              className="ltn__modal-area ltn__add-to-cart-modal-area"
              style={{ display: "block" }}
            >
              <div className="modal fade show" style={{ display: "block" }}>
                <div className="modal-dialog modal-md" role="document">
                  <div className="modal-content">
                    <div className="modal-header">
                      <button
                        type="button"
                        className="close"
                        onClick={() => {
                          setShowDeleteModal(false);
                          setListingToDelete(null);
                        }}
                      >
                        <span aria-hidden="true">&times;</span>
                      </button>
                    </div>
                    <div className="modal-body text-center">
                      <h3>Confirm Delete</h3>
                      <p>
                        Are you sure you want to delete "
                        <strong>{listingToDelete?.title}</strong>"?
                      </p>
                      <p className="text-danger">
                        This action cannot be undone.
                      </p>
                    </div>
                    <div className="modal-footer">
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => {
                          setShowDeleteModal(false);
                          setListingToDelete(null);
                        }}
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={handleDeleteConfirm}
                        disabled={deleteMutation.isPending}
                      >
                        {deleteMutation.isPending ? (
                          <>
                            <FaSpinner className="spinner me-2" />
                            Deleting...
                          </>
                        ) : (
                          "Delete"
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-backdrop fade show"></div>
            </div>
          )}
        </div>

        <style jsx>{`
          .spinner {
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }
          .badge {
            padding: 5px 10px;
            border-radius: 4px;
            font-size: 12px;
            font-weight: 600;
          }
          .badge-primary {
            background-color: #007bff;
            color: white;
          }
          .badge-success {
            background-color: #28a745;
            color: white;
          }
          .badge-warning {
            background-color: #ffc107;
            color: #212529;
          }
          .badge-danger {
            background-color: #dc3545;
            color: white;
          }
          .badge-info {
            background-color: #17a2b8;
            color: white;
          }
          .badge-secondary {
            background-color: #6c757d;
            color: white;
          }
          .card {
            border: 1px solid #ddd;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          }
        `}</style>
      </>
    </ProtectedRoute>
  );
}










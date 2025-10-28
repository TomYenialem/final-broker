"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Head from "next/head";
import ProtectedRoute from "@/components/ProtectedRoute";
import {
  useHouseListings,
  useDeleteHouseListing,
  HouseListing,
} from "@/hooks/useHouseListings";
import toast from "react-hot-toast";
import { FaEdit, FaSpinner, FaTrash } from "react-icons/fa";
import { FaAngleDoubleLeft, FaAngleDoubleRight } from "react-icons/fa";

export default function HouseListingsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("my-properties");
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [listingToDelete, setListingToDelete] = useState<{
    id: string;
    title: string;
  } | null>(null);

  const limit = 10;

  // Fetch house listings
  const { data, isLoading, error, refetch } = useHouseListings({
    page,
    limit,
    status: statusFilter || undefined,
    search: searchQuery || undefined,
  });

  // Debug logging
  console.log("🔍 House Listings Page - Debug Info:", {
    isLoading,
    hasError: !!error,
    hasData: !!data,
    dataKeys: data ? Object.keys(data) : [],
    dataDataLength: data?.data?.length,
    fullData: data,
  });

  const deleteMutation = useDeleteHouseListing();

  const handleDeleteClick = (id: string, title: string) => {
    setListingToDelete({ id, title });
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = () => {
    if (!listingToDelete) return;

    deleteMutation.mutate(listingToDelete.id, {
      onSuccess: () => {
        toast.success("House listing deleted successfully!");
        setShowDeleteModal(false);
        setListingToDelete(null);
        refetch();
      },
      onError: (error: any) => {
        toast.error(
          error?.response?.data?.message || "Failed to delete land listing"
        );
      },
    });
  };

  const handleEditClick = (listing: any) => {
    router.push(`/dashboard/edit/house/${listing.id}`);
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
      const imageUrl = images[0];
      if (imageUrl.startsWith("http")) {
        return imageUrl;
      }
      const backendBaseUrl = (
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"
      ).replace("/api", "");
      return `${backendBaseUrl}${imageUrl}`;
    }
    return "/img/product-3/1.jpg";
  };

  const getCategoryBadgeColor = (category: string) => {
    const colors: Record<string, string> = {
      CAR: "badge-warning",
      HOUSE: "badge-warning",
      LAND: "badge-warning",
      MACHINE: "badge-warning",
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
          <title>House Listings - Admin Dashboard</title>
          <meta
            name="description"
            content="Admin dashboard for managing house listings"
          />
        </Head>

        <div className="body-wrapper ">
          {/* BREADCRUMB AREA START */}
          <div
            className="ltn__breadcrumb-area text-left bg-overlay-white-30 bg-image mb-5 p-0"
            data-bs-bg="img/bg/14.jpg"
          >
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="ltn__breadcrumb-inner">
                    <h1 className="page-title">House Listings</h1>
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
                        <li>
                          <Link href="/dashboard">Dashboard</Link>
                        </li>
                        <li>House Listings</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* BREADCRUMB AREA END */}

          {/* DASHBOARD AREA START */}
          <div className="liton__wishlist-area pb-70  ">
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="ltn__product-tab-area">
                    <div className="container">
                      <div className="row">
                        <div className="col-lg-12">
                          <div className="tab-content">
                            {/* My Properties Tab */}
                            {activeTab === "my-properties" && (
                              <div className="tab-pane fade active show">
                                <div className="ltn__myaccount-tab-content-inner">
                                  {/* Filters */}
                                  <div className="row mb-4">
                                    <div className="col-md-6">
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
                                          placeholder="Search house listings..."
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
                                      href="/dashboard/addlisting/house"
                                      className="btn theme-btn-1 btn-effect-1 text-uppercase"
                                    >
                                      <i className="fas fa-plus"></i> Add New
                                      Land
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
                                  ) : data?.data?.length > 0 ? (
                                    <>
                                      <div className="ltn__my-properties-table table-responsive bg-light">
                                        <table className="table  table-hover align-middle shadow-sm rounded overflow-hidden listingsss"
                                        >
                                          <thead
                                            className="text-white"
                                            style={{
                                              backgroundColor: "#000", // black header
                                            }}
                                          >
                                            <tr>
                                              <th scope="col">Image</th>
                                              <th scope="col">
                                                Property Details
                                              </th>
                                              <th
                                                scope="col"
                                                className="d-none d-md-table-cell"
                                              >
                                                Category
                                              </th>
                                              <th scope="col">Price</th>
                                              <th scope="col">Status</th>
                                              <th
                                                scope="col"
                                                className="d-none d-lg-table-cell"
                                              >
                                                Date Added
                                              </th>
                                              <th scope="col">Edit</th>
                                              <th scope="col">Delete</th>
                                            </tr>
                                          </thead>

                                          <tbody>
                                            {data!.data.map(
                                              (
                                                listing: HouseListing,
                                                index: number
                                              ) => (
                                                <tr
                                                  key={listing.id}
                                                  style={{
                                                    backgroundColor:
                                                      index % 2 === 0
                                                        ? "#fff"
                                                        : "#f8f9fa", // alternating white and gray
                                                  }}
                                                >
                                                  <td className="ltn__my-properties-img">
                                                    <img
                                                      src={getImageUrl(
                                                        listing.images
                                                      )}
                                                      alt={listing.title}
                                                      className="img-thumbnail"
                                                      style={{
                                                        width: "70px",
                                                        height: "70px",
                                                        objectFit: "cover",
                                                        borderRadius: "6px",
                                                      }}
                                                    />
                                                  </td>

                                                  <td>
                                                    <div className="ltn__my-properties-info">
                                                      <h6 className="mb-1 fw-semibold">
                                                        {listing.title}
                                                      </h6>
                                                      <small className="text-muted">
                                                        <i className="icon-placeholder loc me-1"></i>
                                                        {listing.province}
                                                        {listing.municipality &&
                                                          `, ${listing.municipality}`}
                                                      </small>
                                                    </div>
                                                  </td>

                                                  <td className="d-none d-md-table-cell">
                                                    <span
                                                      className={`badge ${getCategoryBadgeColor(
                                                        listing.category
                                                      )}`}
                                                    >
                                                      {listing.category}
                                                    </span>
                                                  </td>

                                                  <td className="fw-medium">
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

                                                  <td className="d-none d-lg-table-cell text-muted">
                                                    {formatDate(
                                                      listing.createdAt
                                                    )}
                                                  </td>

                                                  <td>
                                                    <a
                                                      href="#"
                                                      onClick={(e) => {
                                                        e.preventDefault();
                                                        handleEditClick(
                                                          listing
                                                        );
                                                      }}
                                                    >
                                                      <FaEdit
                                                        style={{
                                                          color: "#007bff",
                                                          cursor: "pointer",
                                                        }}
                                                      />
                                                    </a>
                                                  </td>

                                                  <td>
                                                    <a
                                                      href="#"
                                                      onClick={(e) => {
                                                        e.preventDefault();
                                                        handleDeleteClick(
                                                          listing.id,
                                                          listing.title
                                                        );
                                                      }}
                                                    >
                                                      <FaTrash
                                                        style={{
                                                          color: "#dc3545",
                                                          cursor: "pointer",
                                                        }}
                                                      />
                                                    </a>
                                                  </td>
                                                </tr>
                                              )
                                            )}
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
                                                <FaAngleDoubleLeft />
                                              </a>
                                            </li>
                                            {Array.from(
                                              {
                                                length:
                                                  data?.meta?.totalPages ?? 0,
                                              },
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
                                                    page <
                                                    (data?.meta?.totalPages ??
                                                      1)
                                                  )
                                                    setPage(page + 1);
                                                }}
                                                className={
                                                  page ===
                                                  (data?.meta?.totalPages ?? 1)
                                                    ? "disabled"
                                                    : ""
                                                }
                                              >
                                                <FaAngleDoubleRight />
                                              </a>
                                            </li>
                                          </ul>
                                        </div>
                                      </div>
                                    </>
                                  ) : (
                                    <div className="text-center py-5">
                                      <p>No house listings found.</p>
                                      <Link
                                        href="/dashboard/addlisting/house"
                                        className="btn theme-btn-1 btn-effect-1 text-uppercase mt-3"
                                      >
                                        Add Your First Land Listing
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
        `}</style>
      </>
    </ProtectedRoute>
  );
}

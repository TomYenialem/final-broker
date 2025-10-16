"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Head from "next/head";
import Link from "next/link";
import { useListingsStore } from "@/store/listingsStore";
import {
  MachineFormData,
  MachineCondition,
  SparePartsAvailability,
} from "@/types/listings/machine";
import { useAddMachine } from "@/hooks/useMachines";
import toast from "react-hot-toast";
import { FaSpinner } from "react-icons/fa";

export default function MachineListingForm() {
  const router = useRouter();

  const machineFormData = useListingsStore((state) => state.machineFormData);
  const setMachineFormData = useListingsStore(
    (state) => state.setMachineFormData
  );
  const commonFormData = useListingsStore((state) => state.commonFormData);
  const { mutate: addMachine, isLoading } = useAddMachine();

  const handleInputChange = (field: keyof MachineFormData, value: any) => {
    setMachineFormData({ [field]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    addMachine(
      { commonFormData, machineFormData },
      {
        onSuccess: (response: any) => {
          router.push("/listings/my-listings");
          toast.success(
            response?.message || "Machine listing added successfully!"
          );
        },
        onError: (error: any) => {
          toast.error(
            error?.response?.data?.message || "Failed to add machine listing."
          );
        },
      }
    );
  };

  return (
    <>
      <Head>
        <title>Add Machine Details - Quarter</title>
        <meta
          name="description"
          content="Add specific details for your machine listing"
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
                  <h1 className="page-title">Add Machine Details</h1>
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
                        <Link href="/AddListing">Add Listing</Link>
                      </li>
                      <li>Machine Details</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* BREADCRUMB AREA END */}

        {/* APPOINTMENT AREA START */}
        <div className="ltn__appointment-area pt-115--- pb-120">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="ltn__appointment-inner">
                  <form onSubmit={handleSubmit}>
                    {/* Basic Machine Info */}
                    <div className="ltn__apartments-tab-content-inner">
                      <h6>Basic Machine Information</h6>
                      <div className="row">
                        <div className="col-md-6">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Machine Type *"
                              value={machineFormData.machineType}
                              onChange={(e) =>
                                handleInputChange("machineType", e.target.value)
                              }
                              required
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Model Number"
                              value={machineFormData.modelNumber || ""}
                              onChange={(e) =>
                                handleInputChange("modelNumber", e.target.value)
                              }
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Condition & Specifications */}
                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Condition & Specifications</h6>
                      <div className="row">
                        <div className="col-md-4">
                          <div className="input-item">
                            <select
                              value={machineFormData.condition}
                              onChange={(e) =>
                                handleInputChange("condition", e.target.value)
                              }
                              className="nice-select"
                              required
                            >
                              <option value="">Condition *</option>
                              <option value={MachineCondition.NEW}>New</option>
                              <option value={MachineCondition.USED}>
                                Used
                              </option>
                              <option value={MachineCondition.RECONDITIONED}>
                                Reconditioned
                              </option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Manufacture Year"
                              value={machineFormData.manufactureYear || ""}
                              onChange={(e) =>
                                handleInputChange(
                                  "manufactureYear",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Hours of Use"
                              value={machineFormData.hoursOfUse || ""}
                              onChange={(e) =>
                                handleInputChange("hoursOfUse", e.target.value)
                              }
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Working Capacity & Specifications */}
                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Working Capacity & Specifications</h6>
                      <div className="row">
                        <div className="col-md-12">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Working Capacity (e.g., 5 tons, 200 HP)"
                              value={machineFormData.workingCapacity || ""}
                              onChange={(e) =>
                                handleInputChange(
                                  "workingCapacity",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                        </div>
                      </div>
                      <div className="row mt-3">
                        <div className="col-md-12">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <textarea
                              placeholder="Technical Specifications"
                              rows={4}
                              value={machineFormData.specifications || ""}
                              onChange={(e) =>
                                handleInputChange(
                                  "specifications",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Service & Maintenance */}
                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Service & Maintenance</h6>
                      <div className="row">
                        <div className="col-md-6">
                          <div className="input-item">
                            <select
                              value={machineFormData.sparePartsAvailability}
                              onChange={(e) =>
                                handleInputChange(
                                  "sparePartsAvailability",
                                  e.target.value
                                )
                              }
                              className="nice-select"
                            >
                              <option value="">Spare Parts Availability</option>
                              <option
                                value={SparePartsAvailability.EASILY_AVAILABLE}
                              >
                                Easily Available
                              </option>
                              <option value={SparePartsAvailability.AVAILABLE}>
                                Available
                              </option>
                              <option value={SparePartsAvailability.DIFFICULT}>
                                Difficult
                              </option>
                              <option
                                value={SparePartsAvailability.NOT_AVAILABLE}
                              >
                                Not Available
                              </option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-item input-item-textarea ltn__custom-icon">
                            <input
                              type="text"
                              placeholder="Current Location"
                              value={machineFormData.currentLocation || ""}
                              onChange={(e) =>
                                handleInputChange(
                                  "currentLocation",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                        </div>
                      </div>
                      <div className="row mt-3">
                        <div className="col-md-12">
                          <label className="checkbox-item">
                            Has Service History
                            <input
                              type="checkbox"
                              checked={machineFormData.serviceHistory}
                              onChange={(e) =>
                                handleInputChange(
                                  "serviceHistory",
                                  e.target.checked
                                )
                              }
                            />
                            <span className="checkmark"></span>
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Additional Information */}
                    <div className="ltn__apartments-tab-content-inner mt-40">
                      <h6>Additional Information</h6>
                      <div className="input-item input-item-textarea ltn__custom-icon">
                        <textarea
                          placeholder="Reason for Sale"
                          rows={4}
                          value={machineFormData.reasonForSale || ""}
                          onChange={(e) =>
                            handleInputChange("reasonForSale", e.target.value)
                          }
                        />
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="btn-wrapper text-center--- mt-0">
                      <a
                        href="#"
                        className="btn theme-btn-1 btn-effect-1 text-uppercase"
                        onClick={(e) => {
                          e.preventDefault();
                          router.back();
                        }}
                      >
                        Back
                      </a>
                      <button
                        type="submit"
                        className="btn theme-btn-1 btn-effect-1 text-uppercase"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <FaSpinner className="spinner me-2" />
                            Submitting...
                          </>
                        ) : (
                          "Submit Machine Listing"
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* APPOINTMENT AREA END */}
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
        .mt-40 {
          margin-top: 40px;
        }
      `}</style>
    </>
  );
}

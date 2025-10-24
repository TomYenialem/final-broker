"use client";

import React, { useEffect } from "react";

import Image from "next/image";
import { usePublicListings } from "@/hooks/usePublicListings";
import { FaSpinner } from "react-icons/fa";
import Link from "next/link";
import { LayoutGrid, List } from "lucide-react";

import { BsChevronDoubleLeft, BsChevronDoubleRight } from "react-icons/bs";
import { div } from "framer-motion/client";
import ListingCard from "@/components/ListingCard";
interface CatagoryDetailProps {
  selectedCategory: string;
}

export default function CatagoryDetail({ selectedCategory }: CatagoryDetailProps) {

   
  const filters = {
    category: selectedCategory !== "All" ? selectedCategory : undefined,
    status: "ACTIVE",
    page: 1,
    limit: 12,
  };

  const { data, isLoading, error } = usePublicListings(filters);

  const listings = data?.data || [];


  console.log(listings)


  if (isLoading) {
    return (
      <div className="text-center py-10">
        <FaSpinner className="animate-spin inline-block text-3xl" />
        <p className="mt-3">Loading {selectedCategory} listings...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10 text-danger">
        Failed to load {selectedCategory} listings.
      </div>
    );
  }

  return (
    <>
   
      <div className="wrapper  details">
        <div className="ltn__utilize-overlay"></div>

        <div
          className="ltn__breadcrumb-area text-left bg-overlay-white-30 bg-image "
          data-bs-bg="img/bg/14.jpg"
        >
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="ltn__breadcrumb-inner">
                  <h1 className="page-title">Property of {selectedCategory}</h1>
                  <div className="ltn__breadcrumb-list">
                    <ul>
                      <li>
                        <Link href="index.html">
                          <span className="ltn__secondary-color">
                            <i className="fas fa-home"></i>
                          </span>{" "}
                          Home
                        </Link>
                      </li>
                      <li>{selectedCategory}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="ltn__product-area ltn__product-gutter mb-100">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="ltn__shop-options">
                  <ul>
                    <li>
                      <div className="ltn__grid-list-tab-menu ">
                        <div className="nav">
                          <a
                            className="active show"
                            data-bs-toggle="tab"
                            href="#liton_product_grid"
                          >
                            <LayoutGrid className="w-5 h-5" />
                          </a>
                          <a data-bs-toggle="tab" href="#liton_product_list">
                            <List className="w-5 h-5" />
                          </a>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="short-by text-center">
                        <select className="nice-select">
                          <option>Default sorting</option>
                          <option>Sort by popularity</option>
                          <option>Sort by new arrivals</option>
                          <option>Sort by price: low to high</option>
                          <option>Sort by price: high to low</option>
                        </select>
                      </div>
                    </li>
                    <li>
                      <div className="showing-product-number text-right">
                        <span>Showing 9 of 20 results</span>
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="tab-content">
                  <div
                    className="tab-pane fade active show"
                    id="liton_product_grid"
                  >
                    <div className="ltn__product-tab-content-inner ltn__product-grid-view">
                      <div className="row">
                        <div className="col-lg-12">
                          <div className="ltn__search-widget mb-30">
                            <form action="#">
                              <input
                                type="text"
                                name="search"
                                placeholder="Search your keyword..."
                              />
                              <button type="submit">
                                <i className="fas fa-search"></i>
                              </button>
                            </form>
                          </div>
                        </div>
<div className="row">
  {!isLoading && !error && data?.data && (
    <>
      {data.data.map((listing) => (
        <ListingCard key={listing.id} listing={listing} layout="three" />
      ))}
    </>
  )}
</div>

                      </div>
                    </div>
                  </div>
                  <div className="tab-pane fade" id="liton_product_list">
                    <div className="ltn__product-tab-content-inner ltn__product-list-view">
                      <div className="row">
                        <div className="col-lg-12">
                          <div className="ltn__search-widget mb-30">
                            <form action="#">
                              <input
                                type="text"
                                name="search"
                                placeholder="Search your keyword..."
                              />
                              <button type="submit">
                                <i className="fas fa-search"></i>
                              </button>
                            </form>
                          </div>
                        </div>

                        <div className="row">
  {!isLoading && !error && data?.data && (
    <>
      {data.data.map((listing) => (
        <ListingCard key={listing.id} listing={listing} layout="single" />
      ))}
    </>
  )}
</div>

                        
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="ltn__pagination-area text-center">
                  <div className="ltn__pagination">
                    <ul>
                      <li>
                        <a href="#">
                          <BsChevronDoubleLeft className="w-5 h-5" />
                        </a>
                      </li>
                      <li>
                        <a href="#">1</a>
                      </li>
                      <li className="active">
                        <a href="#">2</a>
                      </li>
                      <li>
                        <a href="#">3</a>
                      </li>
                      <li>
                        <a href="#">...</a>
                      </li>
                      <li>
                        <a href="#">10</a>
                      </li>
                      <li>
                        <a href="#">
                          <BsChevronDoubleRight className="w-5 h-5" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
     
    </>
  );
  
}
 
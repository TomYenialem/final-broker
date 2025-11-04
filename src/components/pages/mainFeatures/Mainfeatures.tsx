"use client";

import Link from "next/link";


export default function MainFeatures() {
  const categories = [
    { label: "CARS", icon: "flaticon-car", value: "CAR" },
    { label: "LANDS", icon: "flaticon-location", value: "LAND" },
    { label: "HOUSES", icon: "flaticon-house", value: "HOUSE" },
    { label: "MACHINES", icon: "fa-solid fa-gears", value: "MACHINE" },
  ];

  return (
    
    <div className="ltn__category-area ltn__product-gutter section-bg-1--- pt-115 pb-90 ">
      <div className="container">
        <div className="row">
          <div className="col-lg-12 text-center">
            <div className="section-title-area">
              <h6 className="section-subtitle ltn__secondary-color">
                Our Services
              </h6>
              <h1 className="section-title">Main Categories</h1>
            </div>
          </div>
        </div>

        <div className="row justify-content-center">
          {categories.map((cat) => (
            <div key={cat.value} className="col-lg-3 col-md-4 col-sm-6 col-6">
              <div className="ltn__category-item ltn__category-item-5 text-center">
                <Link href={`/catagoryListing?category=${cat.value}`}>
                  <span className="category-icon">
                    <i className={cat.icon}></i>
                  </span>
                  <span className="category-title">{cat.label}</span>
                  <span className="category-btn">
                    <i className="flaticon-right-arrow"></i>
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";

export default function MainFeatures() {
  const categories = [
    { label: "CARS", icon: "flaticon-swimming", value: "CAR" },
    { label: "LANDS", icon: "flaticon-secure-shield", value: "LAND" },
    { label: "HOUSES", icon: "flaticon-stethoscope", value: "HOUSE" },
    { label: "MACHINES", icon: "flaticon-slider", value: "MACHINE" },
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
//  <div className="ltn__pagination-area text-center">
//                     <div className="ltn__pagination">
//                       <ul>
//                         <li>
//                           <a href="#">
//                             <BsChevronDoubleLeft className="w-5 h-5" />
//                           </a>
//                         </li>
//                         <li>
//                           <a href="#">1</a>
//                         </li>
//                         <li className="active">
//                           <a href="#">2</a>
//                         </li>
//                         <li>
//                           <a href="#">3</a>
//                         </li>
//                         <li>
//                           <a href="#">...</a>
//                         </li>
//                         <li>
//                           <a href="#">10</a>
//                         </li>
//                         <li>
//                           <a href="#">
//                             <BsChevronDoubleRight className="w-5 h-5" />
//                           </a>
//                         </li>
//                       </ul>
//                     </div>
//                   </div>
"use client";
import Image from "next/image";
import Link from "next/link";
import Slider from "react-slick";
import { useDashboardStats } from "@/hooks/useDashboardStats";

// Import slick carousel CSS - using react-slick's built-in CSS handling
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function RecentListingsCarousel() {
  const { data: stats, isLoading, error } = useDashboardStats();
  const backendBaseUrl = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"
  ).replace("/api", "");

  const getImageUrl = (images?: string[]) => {
    if (images && images.length > 0) {
      const imageUrl = images[0];
      if (imageUrl.startsWith("http")) {
        return imageUrl;
      }
      return `${backendBaseUrl}${imageUrl}`;
    }
    return "/img/product-3/1.jpg";
  };

  if (isLoading)
    return <p className="text-center py-5">Loading recent listings...</p>;
  if (error || !stats)
    return <p className="text-center py-5">Failed to load listings.</p>;

  const recentListings = stats.recentListings.slice(0, 12); // show 12 items

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="ltn__product-slider-area ltn__product-gutter pt-115 pb-90">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center">
            <div className="section-title-area ltn__section-title-2---">
              <h6 className="section-subtitle section-subtitle-2 ltn__secondary-color">
                Properties
              </h6>
              <h1 className="section-title">Recent Listings</h1>
            </div>
          </div>
        </div>

        <Slider {...settings}>
          {recentListings.map((property) => (
            <div key={property.id} className="px-2">
              <div className="ltn__product-item ltn__product-item-4 text-center--- position-relative">
                {/* For Sale Badge */}
                <div className="position-absolute top-0 end-0 m-2">
                  <span className="badge bg-success">For Sale</span>
                </div>

                <div className="product-img position-relative">
                  <Link href={`/product-details/${property.id}`}>
                    <Image
                      src={getImageUrl((property as any).images)}
                      alt={property.title}
                      width={400}
                      height={300}
                      className="img-fluid"
                    />
                  </Link>

                  {property.isFeatured && (
                    <div className="product-badge">
                      <ul>
                        <li className="sale-badge bg-green">Featured</li>
                      </ul>
                    </div>
                  )}

                  <div className="product-img-location-gallery d-flex justify-content-between mt-2">
                    <div className="product-img-location">
                      <ul>
                        <li>
                          <Link href="#">
                            <i className="flaticon-pin"></i>{" "}
                            {property.user
                              ? `${property.user.firstName} ${property.user.lastName}`
                              : property.category}
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="product-info mt-3">
                  <div className="product-price">
                    <span>
                      {property.currency}
                      {property.price}
                    </span>
                  </div>
                  <h2 className="product-title">
                    <Link href={`/product-details/${property.id}`}>
                      {property.title}
                    </Link>
                  </h2>
                  <div className="product-description">
                    <p>Status: {property.status}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}

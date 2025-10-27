"use client";

import SliderSlick from "react-slick";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FaHome, FaCar, FaTree, FaCog } from "react-icons/fa";

const slides = [
  {
    image: "/img/slider/h1.jpg",
    subtitle: "Find Your Dream Home",
    title: "Discover <br /> Modern Houses & Apartments",
    description:
      "From luxury villas to affordable homes — explore verified listings with transparent deals and expert support.",
    category: "HOUSE",
    icon: <FaHome />,
  },
  {
    image: "/img/slider/t3.jpg",
    subtitle: "Cars & Heavy Machines",
    title: "Buy or Sell <br /> Vehicles and Equipment",
    description:
      "Access a marketplace for cars, trucks, and construction machines. Verified sellers and reliable transactions.",
    category: "CAR",
    icon: <FaCar />,
  },
  {
    image: "/img/slider/h2.jpg",
    subtitle: "Land Investment",
    title: "Secure <br /> Prime Land Opportunities",
    description:
      "Find residential, commercial, or agricultural lands with full documentation and investment guidance.",
    category: "LAND",
    icon: <FaTree />,
  },
  {
    image: "/img/slider/m4.jpg",
    subtitle: "Machinery Marketplace",
    title: "Power Your Projects <br /> With Reliable Machines",
    description:
      "From excavators to generators — buy and sell machinery through trusted broker listings.",
    category: "MACHINE",
    icon: <FaCog />,
  },
];

export default function Slider() {
  const router = useRouter();

  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 5000,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
    pauseOnHover: false,
  };

  const handleEnquiryClick = (category: string) => {
    router.push(`/catagoryListing?category=${category}`);
  };

  return (
    <div className="ltn__slider-area ltn__slider-3 section-bg-2">
      <SliderSlick
        {...settings}
        className="ltn__slide-one-active slick-slide-arrow-1 slick-slide-dots-1"
      >
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className="ltn__slide-item ltn__slide-item-2 ltn__slide-item-3 bg-image bg-overlay-theme-black-60"
          >
            <div className="ltn__slide-item-inner text-center">
              <div className="container">
                <div className="row">
                  <div className="col-lg-12 align-self-center">
                    <div className="slide-item-info">
                      <div className="slide-item-info-inner ltn__slide-animation">
                        {/* Icon based on category */}
                        <h6 className="slide-sub-title white-color--- animated">
                          <span>{slide.icon}</span> {slide.subtitle}
                        </h6>

                        <h1
                          className="slide-title animated"
                          dangerouslySetInnerHTML={{ __html: slide.title }}
                        ></h1>

                        <div className="slide-brief animated">
                          <p>{slide.description}</p>
                        </div>

                        <div className="btn-wrapper animated">
                          <button
                            onClick={() => handleEnquiryClick(slide.category)}
                            className="theme-btn-1 btn btn-effect-1"
                          >
                            Make An Enquiry
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Background Image with overlay */}
              <div className="slider-background">
                <Image
                  src={slide.image}
                  alt={slide.subtitle}
                  fill
                  className="object-cover"
                  priority
                />
                <div
                  className="overlay"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    backgroundColor: "rgba(0,0,0,0.5)",
                  }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </SliderSlick>
    </div>
  );
}

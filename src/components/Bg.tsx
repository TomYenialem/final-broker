"use client";

import SliderSlick from "react-slick";
import Image from "next/image";

const slides = [
  {
    image: "/img/slider/h1.jpg",
    subtitle: "Real Estate Agency",
    title: "Find Your Dream <br /> House By Us",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore.",
    link: "/shop",
  },
  {
    image: "/img/slider/t3.jpg",
    subtitle: "Real Estate Agency",
    title: "Find Your Dream <br /> House By Us",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore.",
    link: "/shop",
  },
  {
    image: "/img/slider/h2.jpg",
    subtitle: "Real Estate Agency",
    title: "Find Your Dream <br /> House By Us",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore.",
    link: "/shop",
  },
  {
    image: "/img/slider/m4.jpg",
    subtitle: "Real Estate Agency",
    title: "Find Your Dream <br /> House By Us",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore.",
    link: "/shop",
  },
];

export default function Slider() {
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
                        <h6 className="slide-sub-title white-color--- animated">
                          <span>
                            <i className="fas fa-home"></i>
                          </span>{" "}
                          {slide.subtitle}
                        </h6>
                        <h1
                          className="slide-title animated"
                          dangerouslySetInnerHTML={{ __html: slide.title }}
                        ></h1>
                        <div className="slide-brief animated">
                          <p>{slide.description}</p>
                        </div>
                        <div className="btn-wrapper animated">
                          <a
                            href={slide.link}
                            className="theme-btn-1 btn btn-effect-1"
                          >
                            Make An Enquiry
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Next.js Image with overlay */}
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

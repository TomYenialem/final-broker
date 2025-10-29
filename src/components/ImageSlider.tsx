"use client";

import React from "react";
import Slider from "react-slick";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";


import Image from "next/image";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

interface ImageSliderProps {
  images: string[];
  getImageUrl: (url: string) => string; // function to get full URL
}

export default function ImageSlider({ images, getImageUrl }: ImageSliderProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [photoIndex, setPhotoIndex] = React.useState(0);

  const settings = {
    dots: false,
    arrows: true,
    infinite: true,
    speed: 400,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    prevArrow: <FaArrowLeft className="slick-prev-icon" />,
    nextArrow: <FaArrowRight className="slick-next-icon" />,
  };

  const handleOpenLightbox = (index: number) => {
    setPhotoIndex(index);
    setIsOpen(true);
  };

  const getFullImageUrl = (url: string) =>
    url.startsWith("http") ? url : getImageUrl(url); // ensures full URL

  return (
    <div className="ltn__img-slider-area mb-90">
      {/* Main Slider */}
      <Slider
        {...settings}
        className="row ltn__image-slider-5-active slick-arrow-1 slick-arrow-1-inner ltn__no-gutter-all"
      >
        {images.map((url, i) => (
          <div className="col-lg-12" key={i}>
            <div className="ltn__img-slide-item-4">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenLightbox(i);
                }}
              >
                <Image
                  src={getFullImageUrl(url)}
                  alt={`Image ${i + 1}`}
                  width={1920}
                  height={1080}
                  style={{ width: "100%", height: "80vh", objectFit: "cover" }}
                  priority={i === 0}
                />
              </a>
            </div>
          </div>
        ))}
      </Slider>

      {/* Additional Gallery */}
      <div className="ltn__property-details-gallery mt-4">
        <h4 className="title-2">From Our Gallery</h4>
        <div className="row">
          {images.map((url, i) => (
            <div className="col-md-4 mb-3" key={`thumb-${i}`}>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenLightbox(i);
                }}
              >
                <Image
                  src={getFullImageUrl(url)}
                  alt={`Gallery Image ${i + 1}`}
                  width={600}
                  height={400}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                  }}
                />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {isOpen && (
        <Lightbox
          mainSrc={getFullImageUrl(images[photoIndex])} // now using full URL
          nextSrc={getFullImageUrl(images[(photoIndex + 1) % images.length])}
          prevSrc={getFullImageUrl(
            images[(photoIndex + images.length - 1) % images.length]
          )}
          onCloseRequest={() => setIsOpen(false)}
          onMovePrevRequest={() =>
            setPhotoIndex((photoIndex + images.length - 1) % images.length)
          }
          onMoveNextRequest={() =>
            setPhotoIndex((photoIndex + 1) % images.length)
          }
          imageTitle={`Image ${photoIndex + 1} of ${images.length}`}
        />
      )}
    </div>
  );
}

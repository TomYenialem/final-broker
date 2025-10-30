"use client";

import React from "react";
import Slider from "react-slick";
import Lightbox from "yet-another-react-lightbox";

// ✅ Lightbox Plugins
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";

// ✅ Styles
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Image from "next/image";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

interface ImageSliderProps {
  images: string[];
  getImageUrl: (url: string) => string; // function to get full URL
}

export default function ImageSlider({ images, getImageUrl }: ImageSliderProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [photoIndex, setPhotoIndex] = React.useState(0);

  // ✅ React Slick Settings
  const settings = {
    dots: false,
    arrows: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    prevArrow: <FaArrowLeft className="slick-prev-icon" />,
    nextArrow: <FaArrowRight className="slick-next-icon" />,
  };

  const handleOpenLightbox = (index: number) => {
    setPhotoIndex(index);
    setIsOpen(true);
  };

  const getFullImageUrl = (url: string) =>
    url.startsWith("http") ? url : getImageUrl(url);

  return (
    <div className="ltn__img-slider-area mb-90 relative">
      {/* ✅ Main Image Slider */}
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

      {/* ✅ Thumbnail Gallery */}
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
                    borderRadius: "8px",
                  }}
                />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* ✅ Lightbox with Plugins */}
      <Lightbox
        open={isOpen}
        close={() => setIsOpen(false)}
        index={photoIndex}
        slides={images.map((url) => ({ src: getFullImageUrl(url) }))}
        plugins={[Zoom, Fullscreen, Thumbnails]}
        zoom={{
          maxZoomPixelRatio: 3,
          zoomInMultiplier: 1.5,
        }}
        thumbnails={{
          position: "bottom",
          height: 80,
          borderRadius: 8,
          gap: 8,
        }}
      />

      {/* ✅ Custom Arrows Style */}
      <style jsx global>{`
        .slick-prev-icon,
        .slick-next-icon {
          font-size: 1.5rem;
          color: #333;
          z-index: 10;
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          cursor: pointer;
          background: rgba(255, 255, 255, 0.7);
          border-radius: 50%;
          padding: 8px;
          transition: all 0.2s ease;
        }

        .slick-prev-icon:hover,
        .slick-next-icon:hover {
          background: #fff;
          color: #000;
        }

        .slick-prev-icon {
          left: 15px;
        }

        .slick-next-icon {
          right: 15px;
        }
      `}</style>
    </div>
  );
}

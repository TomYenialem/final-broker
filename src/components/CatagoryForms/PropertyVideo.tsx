"use client";
import { useState } from "react";
import { FaPlay, FaTimes } from "react-icons/fa";

interface PropertyVideoProps {
  listing: any;
}

export default function PropertyVideo({ listing }: PropertyVideoProps) {
  const backendBaseUrl = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"
  ).replace("/api", "");

  const getImageUrl = (url: string) => {
    if (!url) return "/img/others/16.jpg";
    return url.startsWith("http") ? url : `${backendBaseUrl}${url}`;
  };

  const getVideoUrl = (url: string) => {
    if (!url) return "/videos/default.mp4";
    return url.startsWith("http") ? url : `${backendBaseUrl}${url}`;
  };

  const [playingIndex, setPlayingIndex] = useState<number | null>(null);

  if (!listing?.videos || listing.videos.length === 0) return null;

  return (
    <div className="property-video-section">
      <h4 className="title-2 mb-3">Property Video</h4>
      <div className="row">
        {listing.videos.map((videoUrl: string, i: number) => {
          const finalUrl = getVideoUrl(videoUrl);
          const thumbnail = getImageUrl(
            listing.images?.[i] || listing.images?.[0]
          );

          return (
            <div className="col-md-12 mb-4" key={i}>
              <div
                className="position-relative w-100"
                style={{ height: "500px" }}
              >
                {playingIndex === i ? (
                  <>
                    {/* Video Player */}
                    <video
                      src={finalUrl}
                      controls
                      autoPlay
                      className="w-100 h-100 object-fit-cover rounded"
                    />
                    {/* Close Button */}
                    <button
                      onClick={() => setPlayingIndex(null)}
                      className="position-absolute top-0 end-0 m-2 bg-danger text-white d-flex align-items-center justify-content-center"
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        zIndex: 1000,
                        cursor: "pointer",
                      }}
                    >
                      <FaTimes />
                    </button>
                  </>
                ) : (
                  /* Thumbnail with Play Icon */
                  <div
                    className="ltn__video-bg-img ltn__video-popup-height-500 bg-overlay-black-50 bg-image w-100 h-100 rounded"
                    style={{
                      backgroundImage: `url(${thumbnail})`,
                      cursor: "pointer",
                    }}
                    onClick={() => setPlayingIndex(i)}
                  >
                    <div className="d-flex justify-content-center align-items-center h-100 w-100">
                      <FaPlay className="text-white fs-1" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

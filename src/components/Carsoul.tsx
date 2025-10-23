"use client";

import React, {
  useEffect,
  useRef,
  useState,
  TouchEvent,
  KeyboardEvent,
} from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface Slide {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  src: string;
  alt: string;
}

interface CarouselWithGalleryProps {
  slides?: Slide[];
}

export default function CarouselWithGallery({
  slides: initialSlides,
}: CarouselWithGalleryProps) {
  const defaultSlides: Slide[] = [
    {
      id: "land-1",
      category: "Land",
      title: "Acreage with mountain view",
      subtitle: "Perfect development parcel — utilities nearby",
      src: "/img/bg/1.png",
      alt: "Aerial view of open farmland",
    },
    {
      id: "house-1",
      category: "House",
      title: "Modern family home",
      subtitle: "4 beds · 3 baths · 2,400 sqft",
      src: "/img/bg/1.png",
      alt: "Modern house exterior with garden",
    },
    {
      id: "machine-1",
      category: "Machine",
      title: "Construction Excavator",
      subtitle: "Well-maintained — ready to work",
      src: "/img/bg/1.png",
      alt: "Yellow excavator on a site",
    },
    {
      id: "car-1",
      category: "Car",
      title: "Luxury Sedan",
      subtitle: "Low mileage · Single owner",
      src: "/img/bg/1.png",
      alt: "Front three-quarter view of luxury sedan",
    },
  ];

  const slides = initialSlides?.length ? initialSlides : defaultSlides;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // autoplay
  useEffect(() => {
    if (!playing) return;
    autoplayRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 4500);
    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, [playing, slides.length]);

  // pause when tab hidden
  useEffect(() => {
    const handleVisibility = () => setPlaying(!document.hidden);
    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  // keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % slides.length);
      if (e.key === "ArrowLeft")
        setIndex((i) => (i - 1 + slides.length) % slides.length);
      if (e.key === " ") setPlaying((p) => !p);
    };
    window.addEventListener("keydown", onKey as any);
    return () => window.removeEventListener("keydown", onKey as any);
  }, [slides.length]);

  // touch/swipe support
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let startX = 0;
    let moveX = 0;

    const onTouchStart = (e: TouchEvent<HTMLDivElement> | any) => {
      startX = e.touches[0].clientX;
    };
    const onTouchMove = (e: TouchEvent<HTMLDivElement> | any) => {
      moveX = e.touches[0].clientX - startX;
    };
    const onTouchEnd = () => {
      if (Math.abs(moveX) > 50) {
        if (moveX < 0) setIndex((i) => (i + 1) % slides.length);
        else setIndex((i) => (i - 1 + slides.length) % slides.length);
      }
      startX = 0;
      moveX = 0;
    };

    el.addEventListener("touchstart", onTouchStart);
    el.addEventListener("touchmove", onTouchMove);
    el.addEventListener("touchend", onTouchEnd);
    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
    };
  }, [slides.length]);

  return (
    <div className="container py-4">
      {/* Carousel */}
      <div
        ref={containerRef}
        className="position-relative rounded overflow-hidden shadow-lg"
        onMouseEnter={() => setPlaying(false)}
        onMouseLeave={() => setPlaying(true)}
        aria-roledescription="carousel"
      >
        <div className="position-relative" style={{ height: "600px" }}>
          <AnimatePresence initial={false} custom={index}>
            {slides.map((s, i) =>
              i === index ? (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.45 }}
                  className="position-absolute top-0 start-0 w-100 h-100"
                >
                  <Image
                    src={s.src}
                    alt={s.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 1400px"
                    className="object-fit-cover w-100 h-100"
                    priority
                  />

                  <div className="position-absolute top-0 start-0 w-100 h-100 bg-gradient bg-dark opacity-50" />

                  <div
                    className="position-absolute bottom-0 start-0 text-white p-4 p-md-5"
                    style={{ maxWidth: "600px" }}
                  >
                    <span className="badge bg-light text-dark mb-2">
                      {s.category}
                    </span>
                    <h2 className="fs-3 fw-semibold">{s.title}</h2>
                    <p className="text-light">{s.subtitle}</p>
                    <div className="d-flex gap-3 mt-3">
                      <a href="#" className="btn btn-light btn-sm fw-medium">
                        View Details
                      </a>
                      <a
                        href="#"
                        className="btn btn-outline-light btn-sm fw-medium"
                      >
                        Contact Broker
                      </a>
                    </div>
                  </div>
                </motion.div>
              ) : null
            )}
          </AnimatePresence>
        </div>

        {/* Controls */}
        <button
          className="btn btn-dark position-absolute top-50 start-0 translate-middle-y ms-2"
          onClick={() =>
            setIndex((i) => (i - 1 + slides.length) % slides.length)
          }
          aria-label="Previous slide"
        >
          ‹
        </button>
        <button
          className="btn btn-dark position-absolute top-50 end-0 translate-middle-y me-2"
          onClick={() => setIndex((i) => (i + 1) % slides.length)}
          aria-label="Next slide"
        >
          ›
        </button>

        {/* Dots */}
        <div className="position-absolute bottom-0 start-50 translate-middle-x mb-3 d-flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`rounded-circle border-0 ${
                i === index ? "bg-white" : "bg-secondary"
              }`}
              style={{ width: "10px", height: "10px" }}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Gallery */}
      <section className="mt-5">
        <h3 className="fw-semibold mb-3">Featured listings</h3>
        <div className="row g-3">
          {slides.map((s) => (
            <div key={s.id} className="col-6 col-md-3">
              <a
                href="#"
                className="card border-0 shadow-sm text-decoration-none"
              >
                <div className="ratio ratio-4x3">
                  <Image
                    src={s.src}
                    alt={s.alt}
                    fill
                    className="object-fit-cover rounded-top"
                  />
                </div>
                <div className="card-body p-2">
                  <p className="text-muted small mb-1">{s.category}</p>
                  <h6 className="fw-medium text-dark mb-0 text-truncate">
                    {s.title}
                  </h6>
                  <small className="text-secondary">{s.subtitle}</small>
                </div>
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

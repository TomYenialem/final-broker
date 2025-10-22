"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

/**
 * NextJS Carousel + Gallery component (single-file)
 * - Tailwind CSS utility classes assumed available
 * - Uses next/image for optimized delivery
 * - Fully accessible: keyboard, aria, pause on hover, swipe on touch
 * - Drop-in for pages: import CarouselWithGallery from './components/CarouselWithGallery'
 * - Replace `slides` images with your local compressed images in /public/images/
 */

export default function CarouselWithGallery({ slides: initialSlides }) {
  // Default sample slides (replace these with your own /public/images/* files)
  const defaultSlides = [
    {
      id: "land-1",
      category: "Land",
      title: "Acreage with mountain view",
      subtitle: "Perfect development parcel — utilities nearby",
      src: "/images/land1.jpg",
      alt: "Aerial view of open farmland",
    },
    {
      id: "house-1",
      category: "House",
      title: "Modern family home",
      subtitle: "4 beds · 3 baths · 2,400 sqft",
      src: "/images/house1.jpg",
      alt: "Modern house exterior with garden",
    },
    {
      id: "machine-1",
      category: "Machine",
      title: "Construction Excavator",
      subtitle: "Well-maintained — ready to work",
      src: "/images/machine1.jpg",
      alt: "Yellow excavator on a site",
    },
    {
      id: "car-1",
      category: "Car",
      title: "Luxury Sedan",
      subtitle: "Low mileage · Single owner",
      src: "/images/car1.jpg",
      alt: "Front three-quarter view of luxury sedan",
    },
  ];

  const slides =
    initialSlides && initialSlides.length ? initialSlides : defaultSlides;

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const autoplayRef = useRef(null);
  const containerRef = useRef(null);

  // autoplay
  useEffect(() => {
    if (!playing) return;
    autoplayRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 4500);
    return () => clearInterval(autoplayRef.current);
  }, [playing, slides.length]);

  // pause on tab hidden
  useEffect(() => {
    function onVisibility() {
      setPlaying(!document.hidden);
    }
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // keyboard nav
  useEffect(() => {
    function onKey(e) {
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % slides.length);
      if (e.key === "ArrowLeft")
        setIndex((i) => (i - 1 + slides.length) % slides.length);
      if (e.key === " ") setPlaying((p) => !p);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [slides.length]);

  // touch/swipe support
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let startX = 0;
    let moveX = 0;
    function onTouchStart(e) {
      startX = e.touches[0].clientX;
    }
    function onTouchMove(e) {
      moveX = e.touches[0].clientX - startX;
    }
    function onTouchEnd() {
      if (Math.abs(moveX) > 50) {
        if (moveX < 0) setIndex((i) => (i + 1) % slides.length);
        else setIndex((i) => (i - 1 + slides.length) % slides.length);
      }
      startX = 0;
      moveX = 0;
    }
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
    <div className="w-full max-w-[1400px] mx-auto p-4">
      {/* Carousel */}
      <div
        ref={containerRef}
        onMouseEnter={() => setPlaying(false)}
        onMouseLeave={() => setPlaying(true)}
        className="relative rounded-2xl overflow-hidden shadow-lg"
        aria-roledescription="carousel"
      >
        <div className="relative h-[450px] md:h-[520px] lg:h-[600px]">
          <AnimatePresence initial={false} custom={index}>
            {slides.map((s, i) =>
              i === index ? (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.45 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={s.src}
                    alt={s.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 1400px"
                    className="object-cover w-full h-full"
                    priority={i === index}
                  />

                  {/* Gradient overlay + textual content */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                  <div className="absolute left-6 bottom-8 md:left-12 md:bottom-14 text-white max-w-xl">
                    <p className="text-sm uppercase tracking-wider bg-white/10 inline-block px-3 py-1 rounded-full">
                      {s.category}
                    </p>
                    <h2 className="mt-3 text-2xl md:text-4xl font-semibold leading-tight">
                      {s.title}
                    </h2>
                    <p className="mt-2 text-sm md:text-base text-gray-100/90">
                      {s.subtitle}
                    </p>
                    <div className="mt-4 flex gap-3">
                      <a
                        href="#"
                        className="inline-flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg shadow hover:opacity-95"
                        role="button"
                      >
                        View Details
                      </a>
                      <a
                        href="#"
                        className="inline-flex items-center gap-2 border border-white/30 text-white px-4 py-2 rounded-lg hover:bg-white/5"
                        role="button"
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
        <div className="absolute inset-y-0 left-3 flex items-center">
          <button
            onClick={() =>
              setIndex((i) => (i - 1 + slides.length) % slides.length)
            }
            className="p-2 rounded-full bg-black/40 text-white hover:bg-black/60 focus:outline-none"
            aria-label="Previous slide"
          >
            ‹
          </button>
        </div>
        <div className="absolute inset-y-0 right-3 flex items-center">
          <button
            onClick={() => setIndex((i) => (i + 1) % slides.length)}
            className="p-2 rounded-full bg-black/40 text-white hover:bg-black/60 focus:outline-none"
            aria-label="Next slide"
          >
            ›
          </button>
        </div>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-current={i === index}
              className={`w-3 h-3 rounded-full ${
                i === index ? "bg-white" : "bg-white/40"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Quick gallery below carousel */}
      <section className="mt-8">
        <h3 className="text-xl font-semibold mb-4">Featured listings</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {slides.map((s) => (
            <a
              key={s.id}
              href="#"
              className="group block rounded-xl overflow-hidden shadow-sm"
            >
              <div className="relative h-44 md:h-36 lg:h-44">
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="p-3 bg-white">
                <p className="text-sm text-gray-500">{s.category}</p>
                <h4 className="text-sm font-medium mt-1 truncate">{s.title}</h4>
                <p className="text-xs text-gray-400 mt-1">{s.subtitle}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

/*
  Integration notes (short):
  1) Place this file in /components/CarouselWithGallery.jsx
  2) Add Tailwind to your project (https://tailwindcss.com/docs/guides/nextjs)
  3) Install framer-motion: `npm i framer-motion`
  4) Put your optimized images in /public/images/ and name them: land1.jpg, house1.jpg, machine1.jpg, car1.jpg etc. The component will load them from `s.src`.
  5) For server-side image optimization with next/image, make sure to use widths or allow remote domains in next.config.js if using external sources.

  Image processing (local script using sharp) — run locally to crop/resize/compress source files to 1920x900 and web-friendly quality:

  // package.json scripts example
  // "scripts": {
  //   "process-images": "node ./scripts/process-images.js"
  // }

  // scripts/process-images.js (example using sharp)
  // const sharp = require('sharp');
  // const fs = require('fs');
  // const path = require('path');
  // const src = path.join(process.cwd(), 'assets_src');
  // const out = path.join(process.cwd(), 'public/images');
  // fs.readdirSync(src).forEach(file => {
  //   const inFile = path.join(src, file);
  //   const outFile = path.join(out, file.replace(/\.[^.]+$/, '.jpg'));
  //   sharp(inFile)
  //     .resize(1920, 900, { fit: 'cover' })
  //     .jpeg({ quality: 78, chromaSubsampling: '4:2:0' })
  //     .toFile(outFile)
  //     .then(()=>console.log('processed', outFile))
  //     .catch(console.error)
  // });

  Accessibility & performance tips:
  - Keep text contrast high on top of images (we use a gradient overlay).
  - Use next/image for responsive images and courseto reduce CLS.
  - Pre-generate low-quality blur placeholders if you want LCP improvement.
  - Keep consistent aspect ratio for slides (1920x900) so no shifting occurs.
*/

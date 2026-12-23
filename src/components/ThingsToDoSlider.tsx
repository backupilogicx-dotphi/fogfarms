"use client";

import React, { useEffect, useState } from "react";

const THING_IMAGES = [
  { src: "/assets/fog-img/bigimg/activities.jpg", alt: "Camping" },
  { src: "/assets/fog-img/bigimg/naturetrek.png", alt: "Nature Trekking" },
  { src: "/assets/fog-img/bigimg/nighttrek.png", alt: "Night Trekking" },
  { src: "/assets/fog-img/bigimg/karokay.png", alt: "Karaoke" },
  { src: "/assets/fog-img/bigimg/yoga.png", alt: "Yoga and Meditation" },
  { src: "/assets/fog-img/bigimg/pet.png", alt: "Pet Interaction" },
  { src: "/assets/fog-img/bigimg/cycaling.png", alt: "Cycling" },
  { src: "/assets/fog-img/bigimg/botanical.png", alt: "Botanical Tour" },
  { src: "/assets/fog-img/bigimg/plantation.png", alt: "Plantation Drive" },
];

export default function ThingsToDoSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % THING_IMAGES.length);
    }, 4500);
    return () => clearInterval(t);
  }, []);

  const prev = () =>
    setIndex((i) => (i - 1 + THING_IMAGES.length) % THING_IMAGES.length);
  const next = () => setIndex((i) => (i + 1) % THING_IMAGES.length);

  const current = THING_IMAGES[index];

  return (
    <div className="mt-5">
      <div className="swiper testi-activee">
        <div className="swiper-wrapper">
          <div key={current.src} className="swiper-slide ff-fade-in">
            <img
              src={current.src}
              alt={current.alt}
              className="img-fluid thingimg"
            />
          </div>
        </div>
        <div className="sliderbtn">
          <div
            className="swiper-button-next"
            role="button"
            tabIndex={0}
            aria-label="Next activity"
            onClick={next}
            onKeyDown={(e) => e.key === "Enter" && next()}
          />
          <div
            className="swiper-button-prev"
            role="button"
            tabIndex={0}
            aria-label="Previous activity"
            onClick={prev}
            onKeyDown={(e) => e.key === "Enter" && prev()}
          />
        </div>
      </div>
    </div>
  );
}

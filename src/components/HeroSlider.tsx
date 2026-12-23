"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const SLIDES = [
  {
    bgClass: "hikey-slider-bg4",
    subTitle: "Welcome to Fog Farms Organic",
    titleStart: "Reconnect with",
    titleHighlight: "Nature",
    desc: "Experience the serenity of eco-friendly farm stays.",
    bookHref: "/farm-stay",
    colClass: "col-xl-8 col-lg-8 text-center",
  },
  {
    bgClass: "hikey-slider-bg5",
    subTitle: "Welcome to Fog Farms Organic",
    titleStart: "Adventure",
    titleHighlight: "Awaits",
    desc: "Enjoy tranquil moments with fishing, nature trails, and starlit camping.",
    bookHref: "/camping",
    colClass: "col-xl-7 col-lg-6 text-center",
  },
  {
    bgClass: "hikey-slider-bg6",
    subTitle: "Welcome to Fog Farms Organic",
    titleStart: "Eco-",
    titleHighlight: "Education",
    desc: "Join workshops on organic farming and sustainability.",
    bookHref: "/camping",
    colClass: "col-xl-7 col-lg-6 text-center",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % SLIDES.length);

  const slide = SLIDES[index];

  return (
    <section className="hikey-hero-area imgage">
      <div className="container-fluid">
        <div className="row">
          <div className="hikey-slider-wrapper">
            <div className="swiper-container hikey-hero-active">
              <div className="swiper-wrapper">
                <div key={index} className="swiper-slide ff-fade-in">
                  <div className="hikey-slider-height3">
                    <div className={slide.bgClass} />
                    <div className="container-fluid">
                      <div className="row justify-content-center">
                        <div className={slide.colClass}>
                          <div className="hero-content">
                            <h5 className="hero-sub-title">{slide.subTitle}</h5>
                            <h1 className="hero-title">
                              {slide.titleStart}{" "}
                              <span>{slide.titleHighlight}</span>
                            </h1>
                            <p className="hero-desc">{slide.desc}</p>
                            <div className="hero-btn">
                              <a href="tel:+919771835358">Call Now</a>
                            </div>
                            <div className="hero-btn2">
                              <Link href={slide.bookHref}>
                                Book Now <i className="fa-solid fa-plus" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="hikey-hero-arrow-box">
              <button
                type="button"
                className="hero-prev"
                aria-label="Previous slide"
                onClick={prev}
              >
                <i className="fa-solid fa-angle-left" />
              </button>
              <button
                type="button"
                className="hero-next"
                aria-label="Next slide"
                onClick={next}
              >
                <i className="fa-solid fa-angle-right" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

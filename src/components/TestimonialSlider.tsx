"use client";

import React, { useEffect, useState } from "react";

const TESTIMONIALS = [
  {
    quote:
      "“Fog Farms Organic is more than just a retreat; it's a peaceful escape into nature’s lap. From fresh organic produce to eco-friendly living, every detail is thoughtfully curated. The farm’s commitment to sustainability, led by Col. Rakesh and his team at NATGREEN AGRO TOURISM, makes it a must-visit destination for nature lovers and adventure seekers alike!”",
    name: "Shannon Leroy",
    image: "/assets/images/home-2/testi-thumb21.png",
  },
  {
    quote:
      "“Staying at Fog Farms Organic was a truly rejuvenating experience! The lush greenery, sustainable living practices, and warm hospitality made our visit unforgettable. Knowing that the farm is managed with such dedication to nature and organic farming made it even more special. A perfect getaway for those looking to reconnect with nature!”",
    name: "James Mason",
    image: "/assets/images/home-2/testi-thumb22.png",
  },
];

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  const item = TESTIMONIALS[index];

  return (
    <section>
      <div className="testimonial-area style-two">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-12 text-center">
              <div className="section-title text-center">
                <div className="section-sub-title">
                  <h5>Client Say</h5>
                </div>
                <div className="section-main-title">
                  <h1>What Our Customers Are Saying with Excitement</h1>
                </div>
              </div>
            </div>
          </div>

          <div className="row g-0">
            <div className="col-lg-12">
              <div className="swiper testimonial">
                <div className="swiper-wrapper">
                  <div key={index} className="swiper-slide ff-fade-in">
                    <div className="row g-0" style={{ marginTop: "30px" }}>
                      <div className="col-lg-8 col-md-8 col-sm-12">
                        <div className="single-testi-box">
                          <div className="testi-inner-box">
                            <div className="testi-desc">
                              <p>{item.quote}</p>
                            </div>
                            <div className="testi-autor">
                              <div className="testi-autor-content">
                                <h5 className="autor-name">{item.name}</h5>
                                <ul className="testi-rating">
                                  <li>
                                    <i className="bi bi-star-fill" />
                                  </li>
                                  <li>
                                    <i className="bi bi-star-fill" />
                                  </li>
                                  <li>
                                    <i className="bi bi-star-fill" />
                                  </li>
                                  <li>
                                    <i className="bi bi-star-fill" />
                                  </li>
                                  <li>
                                    <i className="bi bi-star-fill" />
                                  </li>
                                </ul>
                              </div>
                              <div className="testi-quote">
                                <img
                                  src="/assets/images/home-1/quote.png"
                                  alt="quote"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-lg-4 col-md-4 col-sm-12">
                        <div className="testi-thumb">
                          <img src={item.image} alt={item.name} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="d-flex justify-content-center gap-3 mt-4">
                  <button
                    type="button"
                    className="btn btn-outline-success btn-sm"
                    onClick={() =>
                      setIndex(
                        (i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                      )
                    }
                    aria-label="Previous testimonial"
                  >
                    <i className="fa-solid fa-angle-left" />
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-success btn-sm"
                    onClick={() =>
                      setIndex((i) => (i + 1) % TESTIMONIALS.length)
                    }
                    aria-label="Next testimonial"
                  >
                    <i className="fa-solid fa-angle-right" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

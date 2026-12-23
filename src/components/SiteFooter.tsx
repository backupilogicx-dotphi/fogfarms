"use client";

import React from "react";
import Link from "next/link";
import { useBookingModal } from "./BookingContext";

export default function SiteFooter() {
  const { openModal } = useBookingModal();

  return (
    <div className="footer-area style-one">
      <div className="container">
        <div className="hikey-button one-style w-100 text-center flotbtn">
          <a
            href="#book"
            className="w-50 text-center border-0"
            onClick={(e) => {
              e.preventDefault();
              openModal();
            }}
          >
            Book Now <i className="fa-solid fa-plus" />
          </a>
        </div>

        <div className="row">
          <div
            className="col-lg-3 col-md-6"
            data-aos="fade-right"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            <div className="footer-logo">
              <Link href="/">
                <img
                  src="/assets/fog-img/foglogo.png"
                  alt="Fog Farms Organic"
                  style={{ width: "200px" }}
                />
              </Link>
            </div>
            <div className="footer-widget-desc">
              <p className="mt-0">
                Fog Farms Organic is a serene retreat located amidst lush
                greenery, offering a harmonious blend of sustainability,
                comfort, and adventure
              </p>
            </div>
            <div className="hikey-button one-style">
              <Link href="/contact">Book Now</Link>
            </div>
          </div>

          <div
            className="col-lg-3 col-md-6"
            data-aos="fade-down"
            data-aos-duration="1000"
            data-aos-delay="400"
          >
            <div className="footer-widget-content pl">
              <div className="footer-widget-title">
                <h4>Quick Links</h4>
              </div>
              <div className="footer-widget-menu">
                <ul>
                  <li>
                    <Link href="/">
                      <i className="fa-solid fa-arrow-right-long" /> Home
                    </Link>
                  </li>
                  <li>
                    <Link href="/about">
                      <i className="fa-solid fa-arrow-right-long" /> About Us
                    </Link>
                  </li>
                  <li>
                    <Link href="/activities">
                      <i className="fa-solid fa-arrow-right-long" /> Our
                      Specialities
                    </Link>
                  </li>
                  <li>
                    <Link href="/corporate-program">
                      <i className="fa-solid fa-arrow-right-long" /> Our Events
                    </Link>
                  </li>
                  <li>
                    <Link href="/activities">
                      <i className="fa-solid fa-arrow-right-long" /> Activities
                    </Link>
                  </li>
                  <li>
                    <Link href="/places-to-visit-in-igatpuri">
                      <i className="fa-solid fa-arrow-right-long" /> Nearby
                      Places
                    </Link>
                  </li>
                  <li>
                    <Link href="/gallery">
                      <i className="fa-solid fa-arrow-right-long" /> Gallery
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact">
                      <i className="fa-solid fa-arrow-right-long" /> Contact
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div
            className="col-lg-3 col-md-6"
            data-aos="fade-down"
            data-aos-duration="1000"
            data-aos-delay="600"
          >
            <div className="footer-widget-content">
              <div className="footer-widget-title">
                <h4>Our Services</h4>
              </div>
              <div className="footer-widget-menu">
                <ul>
                  <li>
                    <Link href="/farm-stay">
                      <i className="fa-solid fa-arrow-right-long" /> Farm Stay
                    </Link>
                  </li>
                  <li>
                    <Link href="/camping">
                      <i className="fa-solid fa-arrow-right-long" /> Camping
                    </Link>
                  </li>
                  <li>
                    <Link href="/business">
                      <i className="fa-solid fa-arrow-right-long" /> Business
                    </Link>
                  </li>
                  <li>
                    <Link href="/celebration">
                      <i className="fa-solid fa-arrow-right-long" /> Celebration
                    </Link>
                  </li>
                  <li>
                    <Link href="/social-gathering">
                      <i className="fa-solid fa-arrow-right-long" /> Social
                      Gathering
                    </Link>
                  </li>
                  <li>
                    <Link href="/school-trip">
                      <i className="fa-solid fa-arrow-right-long" /> School Trip
                    </Link>
                  </li>
                  <li>
                    <Link href="/activities">
                      <i className="fa-solid fa-arrow-right-long" /> Outdoor
                      Activities
                    </Link>
                  </li>
                  <li>
                    <Link href="/education-traing">
                      <i className="fa-solid fa-arrow-right-long" />{" "}
                      Educational/Training Activities
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div
            className="col-lg-3 col-md-6"
            data-aos="fade-down"
            data-aos-duration="1000"
            data-aos-delay="800"
          >
            <div className="footer-widget-content">
              <div className="footer-widget-title">
                <h4>Contact Details:</h4>
              </div>
              <div className="footer-widget-menu">
                <ul>
                  <li>
                    <a href="#managed">
                      <i className="fa-solid fa-arrow-right-long" />{" "}
                      <strong>Managed by:</strong> NATGREEN AGRO TOURISM PVT.
                      LTD.
                    </a>
                  </li>
                  <li>
                    <a href="#address">
                      <i className="fa-solid fa-arrow-right-long" />{" "}
                      <strong>Headquarters: </strong>Sakur, Igatpuri, Nashik,
                      Maharashtra- 422502
                    </a>
                  </li>
                  <li>
                    <a href="tel:9771835358">
                      <i className="fa-solid fa-phone" /> 9771835358
                    </a>
                  </li>
                  <li>
                    <a href="mailto:futureofgardening@gmail.com">
                      <i className="fa-solid fa-envelope" />{" "}
                      futureofgardening@gmail.com
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="row align-items-center">
          <div className="footer-bottom-area">
            <div className="row">
              <div className="col-lg-8 col-md-8 col-sm-12">
                <div className="footer-bottom-content">
                  <p>
                    © 2025 Fog Farms Organic. All Rights Reserved. Made with ❤️
                    Crafted by - Dotphi
                  </p>
                </div>
              </div>

              <div className="col-lg-4 col-md-4 col-sm-12">
                <div className="footer-botton-social-icon">
                  <ul>
                    <li>
                      <a href="#" aria-label="Facebook">
                        <i className="fab fa-facebook-f" />
                      </a>
                    </li>
                    <li>
                      <a href="#" aria-label="X">
                        <i className="fa-brands fa-x-twitter" />
                      </a>
                    </li>
                    <li>
                      <a href="#" aria-label="LinkedIn">
                        <i className="fab fa-linkedin-in" />
                      </a>
                    </li>
                    <li>
                      <a href="#" aria-label="Pinterest">
                        <i className="fab fa-pinterest-p" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <a
        href="https://api.whatsapp.com/send?phone=919771835358&text=Hello%2C%20Welcome%20to%20Fog%20Farm%20Organic!%20I%20want%20more%20information."
        className="float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <i className="fa-brands fa-whatsapp" />
      </a>
    </div>
  );
}

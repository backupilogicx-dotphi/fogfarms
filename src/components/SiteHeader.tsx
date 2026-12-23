"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);

  const toggleSub = (key: string) => {
    setOpenSub((prev) => (prev === key ? null : key));
  };

  const closeMobile = () => {
    setMobileOpen(false);
    setOpenSub(null);
  };

  return (
    <>
      <div id="sticky-header" className="hikey_nav_manu styl-one">
        <div className="container">
          <div className="row menu-bg d-flex align-items-center justify-content-between">
            <div className="col-xl-1 col-lg-1">
              <div className="logo">
                <Link className="logo_img" href="/" title="logo">
                  <img src="/assets/fog-img/foglogo.png" alt="Fog Farms Organic logo" />
                </Link>
                <Link className="main_sticky" href="/" title="logo">
                  <img src="/assets/fog-img/foglogo.png" alt="Fog Farms Organic logo" />
                </Link>
              </div>
            </div>

            <div className="col-xl-8 col-lg-8">
              <nav className="hikey_menu">
                <ul className="nav_scroll">
                  <li>
                    <Link href="/about" className="nav-link">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <a href="#" onClick={(e) => e.preventDefault()}>
                      Our Services <i className="fa-solid fa-angle-down" />
                    </a>
                    <ul className="sub-menu">
                      <li>
                        <Link href="/farm-stay" className="nav-link">
                          Farm Stay
                        </Link>
                      </li>
                      <li>
                        <Link href="/camping" className="nav-link">
                          Camping
                        </Link>
                      </li>
                      <li>
                        <Link href="/business" className="nav-link">
                          Business
                        </Link>
                      </li>
                      <li>
                        <Link href="/celebration" className="nav-link">
                          Celebration
                        </Link>
                      </li>
                      <li>
                        <Link href="/social-gathering" className="nav-link">
                          Social Gathering
                        </Link>
                      </li>
                      <li>
                        <Link href="/school-trip" className="nav-link">
                          School Trip
                        </Link>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <Link href="/contact" className="nav-link">
                      Events
                    </Link>
                    <i className="fa-solid fa-angle-down" />
                    <ul className="sub-menu">
                      <li>
                        <Link href="/education-traing" className="nav-link">
                          Training
                        </Link>
                      </li>
                      <li>
                        <Link href="/corporate-program" className="nav-link">
                          Corporate Programs
                        </Link>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <Link href="/gallery" className="nav-link">
                      Gallery
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="nav-link">
                      Contact
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>

            <div className="col-xl-2 col-lg-2">
              <div className="header-btn">
                <Link href="/contact">Book Now</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Area */}
      <div className="mobile-menu-area sticky d-sm-block d-md-block d-lg-none">
        <div className="mobile-menu-header-bar">
          <Link href="/" onClick={closeMobile}>
            <img
              src="/assets/fog-img/foglogo.png"
              alt="Fog Farms Organic"
              style={{ height: "42px", width: "auto" }}
            />
          </Link>
          <button
            type="button"
            className="mobile-menu-toggle-btn"
            aria-label="Toggle navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <i className={mobileOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"} />
          </button>
        </div>

        {mobileOpen && (
          <nav className="mobile-nav-drawer">
            <ul>
              <li>
                <Link href="/" onClick={closeMobile}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" onClick={closeMobile}>
                  About Us
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  className="mobile-sub-toggle"
                  onClick={() => toggleSub("services")}
                >
                  <span>Our Services</span>
                  <i
                    className={`fa-solid ${
                      openSub === "services" ? "fa-angle-up" : "fa-angle-down"
                    }`}
                  />
                </button>
                {openSub === "services" && (
                  <ul className="mobile-sub-list">
                    <li>
                      <Link href="/farm-stay" onClick={closeMobile}>
                        Farm Stay
                      </Link>
                    </li>
                    <li>
                      <Link href="/camping" onClick={closeMobile}>
                        Camping
                      </Link>
                    </li>
                    <li>
                      <Link href="/business" onClick={closeMobile}>
                        Business
                      </Link>
                    </li>
                    <li>
                      <Link href="/celebration" onClick={closeMobile}>
                        Celebration
                      </Link>
                    </li>
                    <li>
                      <Link href="/social-gathering" onClick={closeMobile}>
                        Social Gathering
                      </Link>
                    </li>
                    <li>
                      <Link href="/school-trip" onClick={closeMobile}>
                        School Trip
                      </Link>
                    </li>
                  </ul>
                )}
              </li>
              <li>
                <Link href="/gallery" onClick={closeMobile}>
                  Gallery
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  className="mobile-sub-toggle"
                  onClick={() => toggleSub("events")}
                >
                  <span>Events</span>
                  <i
                    className={`fa-solid ${
                      openSub === "events" ? "fa-angle-up" : "fa-angle-down"
                    }`}
                  />
                </button>
                {openSub === "events" && (
                  <ul className="mobile-sub-list">
                    <li>
                      <Link href="/education-traing" onClick={closeMobile}>
                        Education/Training Activities
                      </Link>
                    </li>
                    <li>
                      <Link href="/corporate-program" onClick={closeMobile}>
                        Corporate Program
                      </Link>
                    </li>
                  </ul>
                )}
              </li>
              <li>
                <Link href="/activities" onClick={closeMobile}>
                  Activities
                </Link>
              </li>
              <li>
                <Link href="/contact" onClick={closeMobile}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </>
  );
}

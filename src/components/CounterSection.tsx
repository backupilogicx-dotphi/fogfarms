"use client";

import React, { useEffect, useRef, useState } from "react";

const COUNTERS = [
  {
    icon: "/assets/fog-img/home/rating.png",
    target: 10,
    suffix: "+",
    label: "Years Operated",
    delay: "200",
  },
  {
    icon: "/assets/fog-img/home/location-mark.png",
    target: 5,
    suffix: "k+",
    label: "Visitors Hosted",
    delay: "400",
  },
  {
    icon: "/assets/fog-img/home/shape.png",
    target: 5,
    suffix: "",
    label: "Farm Acres",
    delay: "600",
  },
  {
    icon: "/assets/fog-img/home/problem-solving.png",
    target: 50,
    suffix: "+",
    label: "Unique Activities",
    delay: "800",
  },
];

export default function CounterSection() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [started, setStarted] = useState(false);
  const [counts, setCounts] = useState<number[]>(COUNTERS.map(() => 0));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const duration = 900;
    const start = performance.now();

    let rafId = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      setCounts(COUNTERS.map((c) => Math.round(c.target * progress)));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started]);

  return (
    <div className="coutner-area" ref={ref}>
      <div className="container">
        <div className="row counter align-items-center">
          {COUNTERS.map((c, idx) => (
            <div key={c.label} className="col-xl-3 col-lg-4 col-md-6">
              <div
                className="counter-single-box"
                data-aos="fade-down-left"
                data-aos-duration="1000"
                data-aos-delay={c.delay}
              >
                <div className="counter-icon">
                  <img src={c.icon} alt={c.label} />
                </div>
                <div className="counter-content">
                  <div className="odometer-wrapper counter-box-title">
                    <h1 className="odometer">{counts[idx]}</h1>
                    {c.suffix && <h1 className="odometer-plus">{c.suffix}</h1>}
                  </div>
                  <div className="counter-desc">
                    <p>{c.label}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

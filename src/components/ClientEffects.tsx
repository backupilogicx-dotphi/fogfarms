"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    AOS?: {
      init: (opts?: Record<string, unknown>) => void;
      refresh: () => void;
    };
  }
}

export default function ClientEffects() {
  const pathname = usePathname();
  const preloaderRef = useRef<HTMLDivElement | null>(null);

  // Trigger circle-preloader ripple when clicking nav/service links
  useEffect(() => {
    const preloader = preloaderRef.current;
    if (preloader) {
      preloader.classList.remove("animate");
    }

    const mainEl = document.querySelector("main");
    if (mainEl) {
      mainEl.classList.remove("ff-page-enter");
      // Force reflow to replay entrance animation on route change
      void mainEl.offsetWidth;
      mainEl.classList.add("ff-page-enter");
    }
  }, [pathname]);

  useEffect(() => {
    const handleLinkClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("tel:") ||
        href.startsWith("mailto:") ||
        href.startsWith("http") ||
        target.getAttribute("target") === "_blank"
      ) {
        return;
      }

      const preloader = preloaderRef.current;
      if (preloader) {
        preloader.style.left = `${e.clientX}px`;
        preloader.style.top = `${e.clientY}px`;
        preloader.classList.add("animate");
        window.setTimeout(() => {
          preloader.classList.remove("animate");
        }, 2000);
      }
    };

    document.addEventListener("click", handleLinkClick);
    return () => document.removeEventListener("click", handleLinkClick);
  }, []);

  useEffect(() => {
    const aosElements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-aos]")
    );

    if (window.AOS) {
      window.AOS.init({
        offset: 50,
        easing: "ease-in-out",
        delay: 0,
        mirror: false,
        once: true,
      });
      window.AOS.refresh();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("aos-init", "aos-animate");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 80px 0px" }
    );

    aosElements.forEach((el) => {
      el.classList.remove("aos-animate");
      el.classList.add("aos-init");
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 80) {
        requestAnimationFrame(() => {
          el.classList.add("aos-animate");
        });
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const sticky = document.getElementById("sticky-header");
      if (sticky) {
        if (window.scrollY > 100) {
          sticky.classList.add("sticky");
        } else {
          sticky.classList.remove("sticky");
        }
      }

      const progress = document.getElementById("progress");
      const progressValue = document.getElementById("progress-value");
      if (progress) {
        const pos = document.documentElement.scrollTop || document.body.scrollTop;
        const calcHeight =
          document.documentElement.scrollHeight -
          document.documentElement.clientHeight;
        const scrollValue = calcHeight > 0 ? Math.round((pos * 100) / calcHeight) : 0;

        if (pos > 100) {
          progress.classList.remove("hide");
          progress.classList.add("active");
        } else {
          progress.classList.add("hide");
          progress.classList.remove("active");
        }

        if (progressValue) {
          progress.style.background = `conic-gradient(#173929 ${scrollValue}%, #d7d7d7 ${scrollValue}%)`;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div
        ref={preloaderRef}
        id="circle-preloader"
        className="circle-preloader"
      />
      <div id="progress" className="progress hide" onClick={scrollToTop}>
        <div id="progress-value">
          <i className="fa-solid fa-arrow-up" />
        </div>
      </div>
    </>
  );
}

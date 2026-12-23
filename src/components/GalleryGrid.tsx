"use client";

import React, { useState } from "react";

interface GalleryGridProps {
  images: string[];
}

export default function GalleryGrid({ images }: GalleryGridProps) {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  return (
    <>
      <div className="row g-4">
        {images.map((src, i) => (
          <div key={src + i} className="col-lg-4 col-md-6 col-sm-12">
            <div
              className="project-single-box"
              style={{ cursor: "pointer" }}
              onClick={() => setActiveImage(src)}
            >
              <div className="project-thumb">
                <img
                  src={src}
                  alt={`Fog Farms Gallery ${i + 1}`}
                  className="img-fluid w-100"
                  style={{ borderRadius: "10px", objectFit: "cover", height: "280px" }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {activeImage && (
        <div
          className="ff-lightbox-backdrop"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="ff-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="ff-lightbox-close"
              aria-label="Close lightbox"
              onClick={() => setActiveImage(null)}
            >
              &times;
            </button>
            <img src={activeImage} alt="Gallery preview" />
          </div>
        </div>
      )}
    </>
  );
}

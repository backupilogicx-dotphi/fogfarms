import type { Metadata } from "next";
import Link from "next/link";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery | Fog Farms Organic",
};

const GALLERY_IMAGES = [
  "/assets/fog-img/gallery/1.jpg",
  "/assets/fog-img/gallery/2.jpg",
  "/assets/fog-img/gallery/3.jpg",
  "/assets/fog-img/gallery/4.jpg",
  "/assets/fog-img/gallery/5.jpg",
  "/assets/fog-img/gallery/6.jpg",
  "/assets/fog-img/gallery/7.jpg",
  "/assets/fog-img/gallery/8.jpg",
  "/assets/fog-img/gallery/9.jpg",
  "/assets/fog-img/gallery/10.jpg",
  "/assets/fog-img/gallery/11.jpg",
  "/assets/fog-img/gallery/12.jpg",
  "/assets/fog-img/gallery/13.jpg",
  "/assets/fog-img/gallery/14.jpg",
  "/assets/fog-img/gallery/15.jpg",
  "/assets/fog-img/gallery/16.jpg",
  "/assets/fog-img/gallery/17.jpg",
  "/assets/fog-img/gallery/18.jpg",
  "/assets/fog-img/gallery/19.jpg",
  "/assets/fog-img/gallery/20.jpg",
  "/assets/fog-img/gallery/21.21.jpg",
  "/assets/fog-img/gallery/22.jpg",
  "/assets/fog-img/gallery/23-23.jpg",
  "/assets/fog-img/gallery/24.jpg"
];

export default function GalleryPage() {
  return (
    <>
      <section>
    <div className="breadcumb-area"> 
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="breadcumb-content text-center">
                      <h4>Gallery</h4>
                      <ul className="breadcumb-list">
                        <li><Link href="/">Home</Link></li>
                        <li className="list-arrow">I</li>
                        <li>Gallery</li>
                      </ul>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
      <section className="py-5">
        <div className="container">
          <div className="row mb-4">
            <div className="col-lg-12 text-center">
              <div className="section-title text-center">
                <div className="section-sub-title">
                  <h5>Our Gallery</h5>
                </div>
                <div className="section-main-title">
                  <h1>A Glimpse into Sustainable Living</h1>
                </div>
              </div>
            </div>
          </div>
          <GalleryGrid images={GALLERY_IMAGES} />
        </div>
      </section>
    </>
  );
}

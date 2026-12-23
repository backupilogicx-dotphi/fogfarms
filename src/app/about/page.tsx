import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | Fog Farms Organic",
};

export default function Page() {
  return (
    <>
      <section>
    <div className="breadcumb-area">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="breadcumb-content text-center">
                      <h4>About Us</h4>
                      <ul className="breadcumb-list">
                        <li><Link href="/">Home</Link></li>
                        <li className="list-arrow">I</li>
                        <li>About Us</li>
                      </ul>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<section style={{backgroundImage: "url(/assets/fog-img/home/aboubg.jpg)", backgroundSize: "cover"}}>
     <div className="about-area style-two"> 
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-4">
            <div className="about-thumb" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="500">
              <img src="/assets/fog-img/home/ab1.jpg" alt="thumb" />
            </div>
          </div>
           <div className="col-lg-3">
            <div className="about-shape">
              <div className="about-shape-icon">
                <a href="#"></a>
              </div>
              <div className="text-inner">
                <img src="/assets/fog-img/foglogo.png" alt="logo" style={{width: "100px"}} />
              </div>
            </div>
            <div className="about-thumb2" data-aos="fade-down" data-aos-duration="1000" data-aos-delay="300">
              <img src="/assets/fog-img/home/ab2.jpg" alt="img" />
            </div>
          </div>
          <div className="col-lg-5">
            <div className="about-item" data-aos="fade-left"  data-aos-delay="300">
              <div className="section-title">
                <div className="section-sub-title">
                  <h5>About Us</h5>
                </div>
                <div className="section-main-title">
                  <h1 >FOG Farms Organic</h1>
                </div>
                <div className="section-desc text-justify">
                  <p >
                    Fog Farms Organic is a serene retreat located amidst lush greenery, offering a harmonious blend of sustainability, comfort, and adventure. The farm was established by Ex Armed Forces person Col Rakesh who is passionate about nature & sustainable living. The Farm is professionally  managed by NATGREEN AGRO TOURISM PVT. LTD. The farm aims to reconnect individuals with nature through meaningful experiences. We focus on eco-friendly practices that promote organic farming while delivering exceptional hospitality
                  </p>
                  <p>
                   With a unique philosophy embodied in our tagline, "From Soil to Soul," we strive to nurture not just the environment but also the well-being of our visitors. Our farm is a haven for those seeking peace, adventure, or a deep connection with nature.
                  </p>
                </div>
              </div>
           
            </div>
          </div>
         
        </div>
      </div>
    </div>
 </section>
 
 
 
 
 <section className="py-5">
     <div className="about-area">
    <div className="container">
        <div className="row align-items-center" style={{background: "#08240a", borderRadius: "25px"}} data-aos="fade-right" data-aos-duration="1000" data-aos-delay="500">
            <div className="col-lg-6" style={{backgroundImage: "url(/assets/fog-img/home/vimi.jpg)", /* backgroundSize: "cover", */
    height: "100%", backgroundRepeat: "no-repeat", borderRadius: "25px"}}>
                <div className="about-thumb">
                    <img src="/assets/fog-img/home/vimi.jpg" alt="vision mission" />
                </div>
            </div>
            <div className="col-lg-6">
              <div className="row mt">
                  <div className="col-xl-12 col-lg-12">
                    <div className="about-single-box">
                      <div className="about-icon">
                          <img src="/assets/images/home-1/about-icon.png" alt="icon" />
                      </div>
                      <div className="about-content">
                          <h5>Our Vission</h5>
                          <p>To be a leading destination for eco-tourism, blending sustainable farming with unforgettable experiences that inspire harmony between people and nature.</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-12 col-lg-12">
                    <div className="about-single-box">
                      <div className="about-icon">
                          <img src="/assets/images/home-1/about-icon1.png" alt="icon" />
                      </div>
                      <div className="about-content">
                          <h5>Our Mission</h5>
                          <ul>
                              <li>To promote sustainable and organic agricultural practices.</li>
                               <li>To provide eco-friendly, immersive farm stays and outdoor activities.</li>
                                <li>To foster a deeper understanding of the benefits of organic living.</li>
                                 <li>To create a welcoming space where families, friends, and adventurers can connect with nature.</li>
                          </ul>
                      </div>
                    </div>
                  </div>
              </div> 
            </div>
        </div>
    </div>
  </div>
 </section>


    

    

<section style={{marginTop: "70px"}}>

    <div className="fotimg"></div>

</section>
    </>
  );
}

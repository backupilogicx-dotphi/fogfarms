import type { Metadata } from "next";
import Link from "next/link";
import ServiceBookingForm from "@/components/ServiceBookingForm";

export const metadata: Metadata = {
  title: "Kitty Party | Fog Farms Organic",
};

export default function Page() {
  return (
    <>
      <section>
    <div className="kitty"> 
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="breadcumb-content text-center">
                      <h4>Kitty Party</h4>
                      <ul className="breadcumb-list">
                        <li><Link href="/">Home</Link></li>
                        <li className="list-arrow">I</li>
                        <li>Kitty Party</li>
                      </ul>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section> 
<div className="service-details-area"> 
        <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="row">
                  <div className="col-lg-12">
                    <div className="services-details-thumb"data-aos="fade-down" data-aos-duration="1000" data-aos-delay="100">
                      <img src="/assets/fog-img/bigimg/kittypar1.jpg" alt="thumb" />
                    </div>
                    <div className="services-details-content"data-aos="fade-right" data-aos-duration="2000" data-aos-delay="300">
                      <h1 className="sertyt">Host the Perfect Kitty Party in Nature</h1> 
                      
                      <h4 className="services-details-title">Elegant Outdoor Gatherings</h4>
        
                      <p className="services-details-desc">Step into a refreshing, nature-kissed setting for your next kitty party. Surrounded by blooming gardens, open skies, and the soothing sounds of nature, our venue offers the perfect mix of charm and tranquility for a relaxed, fun, and stylish get-together with your favorite ladies. </p>
                      
                             <h4 className="services-details-title">Chic Yet Cozy Ambience</h4>
        
                      <p className="services-details-desc">Enjoy thoughtfully decorated spaces with a rustic flair—ideal for laughter, catching up, and celebrating friendship. From garden tea setups to shaded lounge areas, every corner is crafted to make your kitty party both comfortable and Instagram-worthy.</p>
                      
                       <h4 className="services-details-title">Delight in Farm-Fresh Delicacies</h4>
        
                      <p className="services-details-desc">Savor a spread of delicious bites and beverages made with fresh, organic ingredients from our farm. Whether it's refreshing mocktails, finger foods, or a sit-down brunch, our farm-to-table menu is designed to impress with every bite—light, flavorful, and perfect for a lively afternoon.</p>
                   
                    
                       <h4 className="services-details-title">Fun & Feel-Good Experiences</h4>
        
                      <p className="services-details-desc">Add an extra sparkle to your party with unique, nature-based experiences. Take a leisurely garden walk, try your hand at simple farm activities, or relax with a group wellness session. These little extras make your kitty party not just fun—but unforgettable.</p>
                 
                    </div>
                    <div className="row">
                      <div className="col-lg-6 col-md-6" data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200">
                        <div className="blog-details-thumb two">
                          <img src="/assets/images/inner/kitty1.jpg" alt="thu" />
                        </div>
                      </div>                            	
                      <div className="col-lg-6 col-md-6"data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200">
                        <div className="blog-details-thumb">
                          <img src="/assets/images/inner/kitty-party.png" alt="thu" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
             
            </div>
        </div>
      </div>
      
      <section className="farmform">
          <div className="container">
              <div className="row justify-content-center">
                  <div className="col-lg-8">
            <div className="row form-bg aos-init aos-animate" data-aos="fade-right" data-aos-duration="1000" data-aos-delay="600">
               <div className="contact-form-title">
                    <h2>Book Your Kitty Party,<br /> Relax & Reconnect with Nature</h2>
                  </div>
                       <ServiceBookingForm serviceName="Kitty Party" />

              
              

              
              
                 
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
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

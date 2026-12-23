import type { Metadata } from "next";
import Link from "next/link";
import ServiceBookingForm from "@/components/ServiceBookingForm";

export const metadata: Metadata = {
  title: "Farm Stay | Fog Farms Organic",
};

export default function Page() {
  return (
    <>
      <section>
    <div className="breadcumb-area-1"> 
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="breadcumb-content text-center">
                      <h4>Farm Stay</h4>
                      <ul className="breadcumb-list">
                        <li><Link href="/">Home</Link></li>
                        <li className="list-arrow">I</li>
                        <li>Farm Stay</li>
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
                      <img src="/assets/fog-img/bigimg/farmsaty.png" alt="thumb" />
                    </div>
                    <div className="services-details-content"data-aos="fade-right" data-aos-duration="2000" data-aos-delay="300">
                      <h1 className="sertyt">Experience the Perfect Farm Stay</h1> 
                      
                      <h4 className="services-details-title">Cozy Cottage Accommodations</h4>
        
                      <p className="services-details-desc">Escape to our charming rustic cottages, designed to give you a warm and homely experience. Surrounded by the serene beauty of nature, our cottages are the perfect blend of comfort and simplicity, ensuring you wake up to the sounds of birdsong and fresh, crisp air. </p>
                      
                             <h4 className="services-details-title">Farm-to-Table Dining</h4>
        
                      <p className="services-details-desc">Savor delicious meals crafted from fresh, organic produce straight from our farm. Our farm-to-table dining experience is a celebration of nature’s bounty, offering wholesome and flavorful dishes that nourish both the body and soul. Every bite tells the story of sustainable farming and love for quality food.</p>
                       <h4 className="services-details-title">Engage in Farm Activities</h4>
        
                      <p className="services-details-desc">Immerse yourself in the rhythm of farm life with a variety of hands-on activities. From planting seeds to harvesting crops, feeding animals, or even milking cows, every experience offers a chance to connect with nature. Perfect for families, couples, or solo travelers, these activities make for unforgettable memories.</p>
                 
                    </div>
                    <div className="row">
                      <div className="col-lg-6 col-md-6" data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200">
                        <div className="blog-details-thumb two">
                          <img src="/assets/images/inner/blog-det-thu.jpg" alt="thu" />
                        </div>
                      </div>                            	
                      <div className="col-lg-6 col-md-6"data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200">
                        <div className="blog-details-thumb">
                          <img src="/assets/images/inner/blog-det-thu2.jpg" alt="thu" />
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
                    <h2>Book Your Farm Stay,<br /> Relax & Reconnect with Nature</h2>
                  </div>
                  <ServiceBookingForm serviceName="Farm Stay" />

              
              

              
              
                  
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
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

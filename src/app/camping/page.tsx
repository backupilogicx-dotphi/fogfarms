import type { Metadata } from "next";
import Link from "next/link";
import ServiceBookingForm from "@/components/ServiceBookingForm";

export const metadata: Metadata = {
  title: "Camping | Fog Farms Organic",
};

export default function Page() {
  return (
    <>
      <section>
    <div className="camp"> 
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="breadcumb-content text-center">
                      <h4>Camping</h4>
                      <ul className="breadcumb-list">
                        <li><Link href="/">Home</Link></li>
                        <li className="list-arrow">I</li>
                        <li>Camping</li> 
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
                      <img src="/assets/fog-img/bigimg/camping.png" alt="thumb" />
                    </div>
                    <div className="services-details-content"data-aos="fade-right" data-aos-duration="2000" data-aos-delay="300">
                      <h1 className="sertyt">A Camping Experience Like No Other</h1> 
                      
                      <h4 className="services-details-title">Tented Stays Under the Stars</h4>
        
                      <p className="services-details-desc">Experience the magic of sleeping under a canopy of twinkling stars. Our cozy, well-equipped tents offer the perfect blend of comfort and adventure. Immerse yourself in the serenity of nature as you unwind in the lap of luxury, far away from the city's hustle and bustle.</p>
                      
                             <h4 className="services-details-title">Bonfire Evenings Filled with Stories and Music</h4>
        
                      <p className="services-details-desc">Gather around a crackling bonfire as the evening comes alive with laughter, shared stories, and soulful music. Enjoy the warmth of the fire, the company of fellow adventurers, and the beauty of a starlit night. This is your moment to relax, connect, and create unforgettable memories.</p>
                       <h4 className="services-details-title">Scenic Nature Trails to Explore the Surrounding Beauty</h4>
        
                      <p className="services-details-desc">Embark on scenic nature trails that lead you through breathtaking landscapes, lush greenery, and hidden gems. Whether you're a seasoned trekker or a casual explorer, these trails promise stunning views and a chance to reconnect with the natural world. Adventure awaits at every turn!</p>
                 
                    </div>
                    <div className="row">
                      <div className="col-lg-6 col-md-6" data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200">
                        <div className="blog-details-thumb two">
                          <img src="/assets/fog-img/bigimg/camp1.jpg" alt="thu" />
                        </div>
                      </div>                            	
                      <div className="col-lg-6 col-md-6"data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200">
                        <div className="blog-details-thumb">
                          <img src="/assets/fog-img/bigimg/camp2.jpg" alt="thu" />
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
                    <h2>Book Your Farm Camp <br /> Adventure Awaits</h2>
                  </div>
                       <ServiceBookingForm serviceName="Camping" />

              
              

              
              
                  
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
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

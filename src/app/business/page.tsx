import type { Metadata } from "next";
import Link from "next/link";
import ServiceBookingForm from "@/components/ServiceBookingForm";

export const metadata: Metadata = {
  title: "Business Meeting | Fog Farms Organic",
};

export default function Page() {
  return (
    <>
      <section>
    <div className="business"> 
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="breadcumb-content text-center">
                      <h4>Business Meeting</h4>
                      <ul className="breadcumb-list">
                        <li><Link href="/">Home</Link></li>
                        <li className="list-arrow">I</li>
                        <li>Business Meeting</li>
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
                      <img src="/assets/fog-img/bigimg/business-second.png" alt="thumb" />
                    </div>
                    <div className="services-details-content"data-aos="fade-right" data-aos-duration="2000" data-aos-delay="300">
                      <h1 className="sertyt">Host the Perfect Nature-Inspired Business Meeting</h1> 
                      
                      <h4 className="services-details-title">Inspiring Natural Venues</h4>
        
                      <p className="services-details-desc">Break free from the conventional boardroom and host your meetings in our serene, nature-immersed setting. Surrounded by greenery, our thoughtfully designed meeting spaces blend rustic charm with modern amenities—fostering creativity, focus, and meaningful conversations.</p>
                      
                             <h4 className="services-details-title">Fresh Air, Fresh Thinking</h4>
        
                      <p className="services-details-desc">Boost productivity and well-being with an environment that stimulates clarity and innovation. Whether it’s an open-air terrace or a cozy lodge overlooking scenic views, our spaces provide the perfect backdrop for strategic planning, team building, or brainstorming sessions.</p>
                      
                       <h4 className="services-details-title">Nourish with Nature</h4>
        
                      <p className="services-details-desc">Delight your team or clients with farm-fresh, organic meals served throughout the day. Our chef-curated menus highlight seasonal produce straight from the farm, offering healthy, energizing options that fuel minds and bodies alike.</p>
                      
                       <h4 className="services-details-title">Connect Through Shared Experiences</h4>
        
                      <p className="services-details-desc">Strengthen bonds and build team spirit with engaging outdoor activities—from guided nature walks and group gardening to mindfulness sessions and fireside chats. These shared moments go beyond business, helping teams reconnect with purpose and with each other.</p>
                 
                    </div>
                    <div className="row">
                      <div className="col-lg-6 col-md-6" data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200">
                        <div className="blog-details-thumb two">
                          <img src="/assets/images/inner/business-first.png" alt="thu" />
                        </div>
                      </div>                            	
                      <div className="col-lg-6 col-md-6"data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200">
                        <div className="blog-details-thumb">
                          <img src="/assets/images/inner/happy.jpg" alt="thu" />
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
                    <h2>Book Your Business Meeting,<br /> Relax & Reconnect with Nature</h2>
                  </div> 
                       <ServiceBookingForm serviceName="Business Meeting" />

              
              

              
              
                 
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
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

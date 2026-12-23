import type { Metadata } from "next";
import Link from "next/link";
import ServiceBookingForm from "@/components/ServiceBookingForm";

export const metadata: Metadata = {
  title: "School Trip | Fog Farms Organic",
};

export default function Page() {
  return (
    <>
      <section>
    <div className="school"> 
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="breadcumb-content text-center">
                      <h4>School Trip</h4>
                      <ul className="breadcumb-list">
                        <li><Link href="/">Home</Link></li>
                        <li className="list-arrow">I</li>
                        <li>School Trip</li>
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
                      <img src="/assets/fog-img/bigimg/school-trip.png" alt="thumb" />
                    </div>
                    <div className="services-details-content"data-aos="fade-right" data-aos-duration="2000" data-aos-delay="300">
                      <h1 className="sertyt">Experience the Perfect School Trip in Nature</h1> 
                      
                      <h4 className="services-details-title">Safe and Scenic Outdoor Learning Spaces</h4>
        
                      <p className="services-details-desc">Take learning beyond the classroom with an educational adventure in nature. Our farm offers a safe, engaging environment where students can explore, discover, and connect with the natural world. Surrounded by greenery and fresh air, it’s the perfect setting for young minds to grow and thrive. </p>
                      
                             <h4 className="services-details-title">Comfortable and Kid-Friendly Facilities</h4>
        
                      <p className="services-details-desc">With spacious, clean, and well-organized areas for both learning and relaxation, our farm is designed to keep students comfortable and engaged. Whether it's under a shady tree or in our rustic learning pavilions, every spot invites curiosity and wonder.</p>
                      
                       <h4 className="services-details-title">Learning Through Farm-to-Table Fun</h4>
        
                      <p className="services-details-desc">Introduce students to the journey of food from soil to plate. Our farm-to-table meals, made with fresh, organic ingredients, offer a tasty and educational experience. Kids enjoy wholesome, delicious food while understanding the importance of sustainability and healthy eating.</p>
                      
                      <h4 className="services-details-title">Hands-On Learning Adventures</h4>
        
                      <p className="services-details-desc">From planting seeds and harvesting vegetables to feeding farm animals and observing eco-friendly farming practices, every activity is a chance to learn by doing. These hands-on experiences foster environmental awareness, teamwork, and a lasting appreciation for nature.</p>
                 
                    </div>
                    <div className="row">
                      <div className="col-lg-6 col-md-6" data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200">
                        <div className="blog-details-thumb two">
                          <img src="/assets/images/inner/schoolimg.jpg" alt="thu" />
                        </div>
                      </div>                            	
                      <div className="col-lg-6 col-md-6"data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200">
                        <div className="blog-details-thumb">
                          <img src="/assets/images/inner/schoolimg1.jpg" alt="thu" />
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
                    <h2>Book Your School Trip,<br /> Relax & Reconnect with Nature</h2>
                  </div> 
                       <ServiceBookingForm serviceName="School Trip" />

              
              

              
              
                 
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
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

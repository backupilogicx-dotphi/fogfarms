import type { Metadata } from "next";
import Link from "next/link";
import ServiceBookingForm from "@/components/ServiceBookingForm";

export const metadata: Metadata = {
  title: "Family Party | Fog Farms Organic",
};

export default function Page() {
  return (
    <>
      <section>
    <div className="family"> 
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="breadcumb-content text-center">
                      <h4>Family Party</h4>
                      <ul className="breadcumb-list">
                        <li><Link href="/">Home</Link></li>
                        <li className="list-arrow">I</li>
                        <li>Family Party</li>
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
                      <img src="/assets/fog-img/bigimg/familypar1.jpg" alt="thumb" />
                    </div>
                    <div className="services-details-content"data-aos="fade-right" data-aos-duration="2000" data-aos-delay="300">
                      <h1 className="sertyt">Experience the Perfect Family Party in Nature</h1> 
                      
                      <h4 className="services-details-title">Nature-Inspired Celebration Spaces</h4>
        
                      <p className="services-details-desc">Bring your loved ones together in a beautiful outdoor setting designed for meaningful connections and joyful celebrations. Whether it's a family reunion, anniversary, or a multi-generational get-together, our open natural spaces provide the perfect atmosphere to relax, bond, and make lasting memories. </p>
                      
                             <h4 className="services-details-title">Comfortable and Cozy Gathering Areas</h4>
        
                      <p className="services-details-desc">Our family-friendly spaces are thoughtfully designed to offer both comfort and charm. With shaded picnic areas, rustic seating, and plenty of room to roam, everyone—from grandparents to toddlers—can feel at home while enjoying the great outdoors.</p>
                       <h4 className="services-details-title">Fresh, Family-Style Farm Meals</h4>
        
                      <p className="services-details-desc">Enjoy delicious farm-to-table meals made with love and ingredients harvested right from our fields. From shared platters to hearty dishes and sweet homemade treats, our menu brings families together around the table, creating moments that are as flavorful as they are heartwarming.</p>
                      
                       <h4 className="services-details-title">Activities for All Ages</h4>
        
                      <p className="services-details-desc">Keep everyone entertained with a variety of fun and interactive farm activities. Whether it's kids feeding animals, teens exploring the garden, or adults enjoying a quiet stroll through nature, there’s something for every member of the family to enjoy together.</p>
                 
                    </div>
                    <div className="row">
                      <div className="col-lg-6 col-md-6" data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200">
                        <div className="blog-details-thumb two">
                          <img src="/assets/images/inner/familyy.jpg" alt="thu" />
                        </div>
                      </div>                            	
                      <div className="col-lg-6 col-md-6"data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200">
                        <div className="blog-details-thumb">
                          <img src="/assets/images/inner/famil.jpg" alt="thu" />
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
                    <h2>Book Your Family Party,<br /> Relax & Reconnect with Nature</h2>
                  </div>
              
              
                  
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
                   <ServiceBookingForm serviceName="Family Party" />

              
              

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

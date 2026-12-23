import type { Metadata } from "next";
import Link from "next/link";
import ServiceBookingForm from "@/components/ServiceBookingForm";

export const metadata: Metadata = {
  title: "Social Gathering | Fog Farms Organic",
};

export default function Page() {
  return (
    <>
      <section>
    <div className="social"> 
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="breadcumb-content text-center">
                      <h4>Social Gathering</h4>
                      <ul className="breadcumb-list">
                        <li><Link href="/">Home</Link></li>
                        <li className="list-arrow">I</li>
                        <li>Social Gathering</li>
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
                      <img src="/assets/fog-img/bigimg/gathring.jpg" alt="thumb" />
                    </div>
                    <div className="services-details-content"data-aos="fade-right" data-aos-duration="2000" data-aos-delay="300">
                      <h1 className="sertyt">Host the Perfect Social Gathering in Nature</h1> 
                      
                      <h4 className="services-details-title">Scenic Outdoor Spaces</h4>
        
                      <p className="services-details-desc">Reconnect with friends and loved ones in our beautifully natural setting. Whether it’s a casual get-together, reunion, picnic, or festive celebration, our open-air spaces offer the ideal blend of relaxation and charm. Surrounded by trees, open skies, and fresh air, every gathering becomes a refreshing escape.</p>
                      
                             <h4 className="services-details-title">Warm and Welcoming Ambience</h4>
        
                      <p className="services-details-desc">Enjoy a cozy, down-to-earth atmosphere where laughter flows freely and memories are made. Our rustic seating areas, ambient lighting, and natural décor provide a relaxed yet inviting environment perfect for conversations, games, and heartfelt moments.</p>
                      
                       <h4 className="services-details-title">Fresh, Flavorful Farm Fare</h4>
        
                      <p className="services-details-desc">Treat your guests to delicious meals made from fresh, organic ingredients grown right here on the farm. From casual bites to shared platters and hearty meals, our menus are designed to bring people together around the table with food that’s as wholesome as it is flavorful.</p>
                      
                      <h4 className="services-details-title">Meaningful Shared Moments</h4>
        
                      <p className="services-details-desc">Add depth to your gathering with nature-based activities that invite everyone to unwind and reconnect. Enjoy group walks, storytelling by the fire, DIY garden projects, or simply relax in hammocks under the trees. These simple pleasures make your time together truly memorable.</p>
                 
                    </div>
                    <div className="row">
                      <div className="col-lg-6 col-md-6" data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200">
                        <div className="blog-details-thumb two">
                          <img src="/assets/images/inner/gathring-first.png" alt="thu" />
                        </div>
                      </div>                            	
                      <div className="col-lg-6 col-md-6"data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200">
                        <div className="blog-details-thumb">
                          <img src="/assets/images/inner/gathring-second.png" alt="thu" />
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
                    <h2>Book Your Social Gathering,<br /> Relax & Reconnect with Nature</h2>
                  </div>
                 <ServiceBookingForm serviceName="Social Gathering" />

              
              

              
              
                  
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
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

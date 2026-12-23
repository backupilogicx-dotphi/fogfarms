import type { Metadata } from "next";
import Link from "next/link";
import ServiceBookingForm from "@/components/ServiceBookingForm";

export const metadata: Metadata = {
  title: "Birthday Party | Fog Farms Organic",
};

export default function Page() {
  return (
    <>
      <section>
    <div className="brithday"> 
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="breadcumb-content text-center">
                      <h4>Birthday Party</h4>
                      <ul className="breadcumb-list">
                        <li><Link href="/">Home</Link></li>
                        <li className="list-arrow">I</li>
                        <li>Birthday Party</li>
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
                      <img src="/assets/fog-img/bigimg/birthday11.jpg" alt="thumb" />
                    </div>
                    <div className="services-details-content"data-aos="fade-right" data-aos-duration="2000" data-aos-delay="300">
                      <h1 className="sertyt">Celebrate the Perfect Birthday in Nature</h1> 
                      
                      <h4 className="services-details-title">Delightful Outdoor Party Spaces</h4>
        
                      <p className="services-details-desc">Make your birthday truly special in a beautiful natural setting. Surrounded by fresh air, open skies, and scenic greenery, our outdoor venues provide the perfect backdrop for joyful celebrations—whether it’s a child’s fun-filled party or an adult’s relaxed gathering with loved ones. </p>
                      
                             <h4 className="services-details-title">Cozy and Personalized Atmosphere</h4>
        
                      <p className="services-details-desc">Enjoy a warm and welcoming space that’s both charming and customizable. From picnic-style setups to rustic décor and playful details, we create an environment that reflects your style and makes guests feel at home in nature’s embrace.</p>
                       <h4 className="services-details-title">Farm-to-Table Birthday Feasts</h4>
        
                      <p className="services-details-desc">Treat your guests to a delicious farm-fresh menu made with organic ingredients straight from our land. From kid-friendly bites to gourmet dishes for grown-ups, our birthday spreads are full of flavor, freshness, and love. Every meal is a celebration of real food and joyful gatherings.</p>
                       <h4 className="services-details-title">Fun-Filled Nature Activities</h4>
                      
                      <p className="services-details-desc">Add a playful twist to the party with engaging, hands-on farm and nature activities. Let kids enjoy feeding animals, exploring gardens, or playing outdoor games, while adults can relax or join in on the fun. These moments bring everyone together and create memories that last long after the candles are blown out.</p>
                 
                    </div>
                    <div className="row">
                      <div className="col-lg-6 col-md-6" data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200">
                        <div className="blog-details-thumb two">
                          <img src="/assets/images/inner/brithday1.jpg" alt="thu" />
                        </div>
                      </div>                            	
                      <div className="col-lg-6 col-md-6"data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200">
                        <div className="blog-details-thumb">
                          <img src="/assets/images/inner/brithday2.jpg" alt="thu" />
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
                    <h2>Book Your Birthday Party,<br /> Relax & Reconnect with Nature</h2>
                  </div> 
                       <ServiceBookingForm serviceName="Birthday Party" />

              
              

              
              
                  
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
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

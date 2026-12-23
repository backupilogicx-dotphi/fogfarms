import type { Metadata } from "next";
import Link from "next/link";
import ServiceBookingForm from "@/components/ServiceBookingForm";

export const metadata: Metadata = {
  title: "Celebration | Fog Farms Organic",
};

export default function Page() {
  return (
    <>
      <section>
    <div className="celebration"> 
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="breadcumb-content text-center">
                      <h4>Celebration</h4>
                      <ul className="breadcumb-list">
                        <li><Link href="/">Home</Link></li>
                        <li className="list-arrow">I</li>
                        <li>Social Gatharing</li>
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
                      <img src="/assets/fog-img/bigimg/social-party.png" alt="thumb" />
                    </div>
                    <div className="services-details-content"data-aos="fade-right" data-aos-duration="2000" data-aos-delay="300">
                      <h1 className="sertyt">Celebrate in Nature’s Embrace</h1> 
                      
                      <h4 className="services-details-title">Enchanting Outdoor Venues</h4>
        
                      <p className="services-details-desc">Host your special moments in the heart of nature. Our scenic outdoor settings—surrounded by lush greenery, blooming flowers, and open skies—offer a magical backdrop for weddings, birthdays, anniversaries, and milestone events. Whether it’s an intimate gathering or a grand celebration, every moment here feels truly special.</p>
                      
                             <h4 className="services-details-title">Nature-Inspired Decor and Ambience</h4>
        
                      <p className="services-details-desc">Let nature set the scene with effortlessly beautiful surroundings. Our rustic-chic décor and customizable setups create the perfect blend of elegance and earthy charm. From floral arches to candlelit paths, each detail is thoughtfully designed to reflect your unique style and the natural beauty around you.</p>
                      
                       <h4 className="services-details-title">Wholesome Farm-Fresh Feasts</h4>
        
                      <p className="services-details-desc">Delight your guests with a farm-to-table dining experience that’s both indulgent and nourishing. Our menus feature fresh, organic ingredients harvested from our own farm, crafted into mouthwatering dishes that celebrate the flavors of the season. Every meal is a toast to sustainability and heartfelt hospitality.</p>
                      
                           <h4 className="services-details-title">Unforgettable Shared Experiences</h4>
        
                      <p className="services-details-desc">Turn your celebration into a weekend of memories with immersive nature experiences—from bonfire evenings and stargazing to guided walks and farm tours. These add-on activities bring loved ones closer and make your celebration truly one-of-a-kind.</p>
                 
                    </div>
                    <div className="row">
                      <div className="col-lg-6 col-md-6" data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200">
                        <div className="blog-details-thumb two">
                          <img src="/assets/images/inner/social-party-1.png" alt="thu" />
                        </div>
                      </div>                             	
                      <div className="col-lg-6 col-md-6"data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200">
                        <div className="blog-details-thumb">
                          <img src="/assets/images/inner/social-party-2.png" alt="thu" />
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
                    <h2>Book Your Celebration,<br /> Relax & Reconnect with Nature</h2>
                  </div>
                       <ServiceBookingForm serviceName="Celebration" />

              
              

              
              
                  
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
              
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

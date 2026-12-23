import type { Metadata } from "next";
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import CounterSection from "@/components/CounterSection";
import ContactCallForm from "@/components/ContactCallForm";
import TestimonialSlider from "@/components/TestimonialSlider";
import ThingsToDoSlider from "@/components/ThingsToDoSlider";

export const metadata: Metadata = {
  title: "Fog Farms Organic | Eco-Friendly Farm Stay & Organic Retreat in Igatpuri",
};

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      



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

                    Fog Farms Organic is a serene retreat located amidst lush greenery, offering a harmonious blend of sustainability, comfort, and adventure. The farm was established by Ex Armed Forces person Col Rakesh who is passionate about nature & sustainable living. The Farm is professionally  managed by NATGREEN AGRO TOURISM PVT. LTD. The farm aims to reconnect individuals with nature through meaningful experiences. We focus on eco-friendly practices that promote organic farming while delivering exceptional hospitality.

                  </p>

                  <p>

                   With a unique philosophy embodied in our tagline, "From Soil to Soul," we strive to nurture not just the environment but also the well-being of our visitors. Our farm is a haven for those seeking peace, adventure, or a deep connection with nature.

                  </p>

                </div>

              </div>

            <div className="choose-btn">

                  <a href="tel:+91 9771835358">Call Now</a>

                     <Link href="/about">Read More</Link>

              </div>

            </div>

          </div>

         

        </div>

      </div>

    </div>

 </section>

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 

 <section className="py-5" >

  

    <div className="container mt-20 mb-20">

      <div className="row">

          <div className="col-md-12 col-lg-12 col-sm-12">

              <div className="section-main-title  text-center">

                  <h1 className="mb-20 pt-30">Nearby Places</h1>

                </div>

          </div>

           <div className="col-md-6 col-sm-12 col-xl-6 mb-30">

              <div className="about-thumb top" data-aos="fade-down" data-aos-duration="1000" data-aos-delay="300">

              <img src="/assets/fog-img/home/nashik.jpg" className="img-fluid " alt="" /> 

           </div>

          </div>

        <div className="col-lg-6 col-sm-12 col-xl-6 ">

          <div className="about-items text-left ">

              <div className="about-thumb" data-aos="fade-down" data-aos-duration="1000" data-aos-delay="300" >

           <div className="section-title">

              <div className="section-main-title text-left pt-0">

                <h1>Nashik</h1>

                <h3> Where Nature Meets Serenity</h3>

                </div>

                </div>

                 

                <p>Nestled in the lush Weste rn Ghats, Nashik is a tranquil escape filled with scenic valleys, rivers, and waterfalls. Ideal for trekkers and nature lovers alike, it offers stunning spots like Anjneri, Brahmagiri, and the peaceful Godavari River. Whether you&apos;re seeking adventure or calm, Nashik is a perfect blend of beauty, peace, and unforgettable experiences.</p>

                

                

                

              </div>

            </div>

          

          <div className="choose-btn ">

       <Link href="/places-to-visit-in-nashik" className="text-end"> Place to Visit In Nashik</Link>

        </div> 

     </div>

     </div> 

     <div className="row">

         <div className="col-md-6 col-lg-6 col-sm-12" style={{paddingBottom: "10px"}}>

          <div className="about-items ">

            <div className="about-thumb" data-aos="fade-down" data-aos-duration="1000" data-aos-delay="300" >

            <div className="section-title mb-30px">

              <div className="section-main-title text-left">

                <h1>Igatpuri</h1>

                <h3> A Nature Lover's Paradise</h3>

                </div>

                </div>

                <p>Nestled in the Sahyadri Hills, Igatpuri is a serene hill station offering misty valleys, lush hills, and clear lakes. Ideal for trekking, it features trails like Kalsubai, Maharashtra’s highest peak, and peaceful spots like Bhatsa River Valley. With ancient forts, dense forests, and waterfalls, Igatpuri is the perfect retreat for nature enthusiasts and adventure seekers alike. The region also boasts vibrant birdlife and offers stunning viewpoints for photographers. Whether you seek tranquility or thrill, Igatpuri promises an unforgettable escape.</p>

              </div>

           </div>

          

  

      <div className="choose-btn">

         <Link href="/places-to-visit-in-igatpuri">Place To Visit In Igatpuri</Link>

         </div>

      </div>

      <div className="col-md-6 col-sm-12 col-lx-6">

          <div className="about-thumb top" data-aos="fade-down" data-aos-duration="1000" data-aos-delay="300">

             <img src="/assets/fog-img/home/igat.jpg" className="img-fluid" alt="" />

         </div>

      </div>

    </div>    

    

 </div>

</section>

 

 

 

 

 

          

 

 

 

 

 

 

 

                  

 

 

 

 

 

 

 

 

          

 

 

 

 

 

 

         

 

 

   

 



 <section className="secol">

     <div className="feature-area style-one">

    <div className="container">

         <div className="row">

          <div className="col-lg-12">

            <div className="section-title text-center">

              <div className="section-main-title">

                <h1 style={{color: "#fffa9d!important"}}>Our Services</h1>

              </div>

            </div>

          </div>

        </div> 

      <div className="row justify-content-center">

          <div className="col-lg-4 col-sm-12 mb-3" data-aos="fade-right" data-aos-duration="2000" data-aos-delay="600">

          <div className="serwrap">

            <Link href="/farm-stay"><img src="/assets/fog-img/home/farm.jpg" className="img-fluid" alt="Beautiful homes" /></Link>

          </div>

          <div className="sercon">

           <Link href="/farm-stay">

                <h3>Farm Stay</h3>

       

           </Link>

          </div>

        </div>

          <div className="col-lg-4  col-sm-12 mb-3"data-aos="fade-left" data-aos-duration="2000" data-aos-delay="600">

              <div className="serwrap">

            <Link href="/camping"><img src="/assets/fog-img/home/tent.jpeg" className="img-fluid" alt="Beautiful homes" /></Link>

          </div>

          <div className="sercon">

           <Link href="/camping">

                <h3>Camping</h3>

           

           </Link>

          </div>

        </div>

           <div className="col-lg-4 col-sm-12 mb-3"data-aos="fade-right" data-aos-duration="2000" data-aos-delay="600">

          <div className="serwrap">

              <Link href="/business"><img src="/assets/fog-img/home/busines.jpg" className="img-fluid" alt="Beautiful homes" /></Link>

          </div>

          <div className="sercon">

           <Link href="/business">

                <h3>Business Meeting</h3>

         

           </Link>

          </div>

        </div>

        <div className="col-lg-4  col-sm-12 mb-3"data-aos="fade-right" data-aos-duration="2000" data-aos-delay="600">

          <div className="serwrap">

            <Link href="/celebration"><img src="/assets/fog-img/home/celee.jpg" className="img-fluid" alt="Beautiful homes" /></Link>

          </div>

          <div className="sercon">

           <Link href="/celebration">

                <h3>Celebration</h3>

         

           </Link>

          </div>

        </div>

        <div className="col-lg-4 col-sm-12 mb-3"data-aos="fade-right" data-aos-duration="2000" data-aos-delay="600">

          <div className="serwrap">

             <Link href="/social-gathering"><img src="/assets/fog-img/home/sociall.jpg" className="img-fluid" alt="Beautiful homes" /></Link>

          </div>

          <div className="sercon">

           <Link href="/social-gathering">

                <h3>Social Gathering</h3>

          

           </Link>

          </div>

        </div>

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

        

     

        

        

        

        

        

        

        

        

        

        

          

        

        

        

        <div className="col-lg-4 col-sm-12 mb-3"data-aos="fade-right" data-aos-duration="2000" data-aos-delay="600">

          <div className="serwrap">

           <Link href="/school-trip"> <img src="/assets/fog-img/home/schooll.jpg" className="img-fluid" alt="Beautiful homes" /></Link>

          </div>

          <div className="sercon">

           <Link href="/school-trip">

                <h3>School Trip</h3> 



           </Link>

          </div>

        </div>

        

        

        

        

        

        

        

            

        

        

        

        

        

        

        

        

        

        

           

        

        

        

      </div>

    </div>

  </div>

 </section>

 

 

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

    

  
      <CounterSection />
      <section>

      <div className="why-choose-area">

      <div className="container">

          <div className="row">

            <div className="col-lg-6">

              <div className="section-title" data-aos="fade-down" data-aos-duration="1000" data-aos-delay="100">

                <div className="section-sub-title">

                  <h5>Why choose Us</h5>

                </div>

                <div className="section-main-title">

                  <h1>Fog Farms Organic?</h1>

                </div>

                <div className="section-desc">

                  <p>Reconnect with nature through eco-friendly practices and exceptional hospitality</p>

                </div>

              </div>

              <div className="single-choose-box" data-aos="fade-down-right" data-aos-duration="1000" data-aos-delay="200">

                <div className="choose-icon">

                    <img src="/assets/fog-img/home/save-the-world.png" alt="icon" />

                </div>

                <div className="choose-content">

                    <h5>Sustainability</h5>

                    <p>We are committed to protecting the environment with organic farming and eco-tourism initiatives. </p>

                </div>

              </div>

              <div className="single-choose-box upp"data-aos="fade-down-right" data-aos-duration="1000" data-aos-delay="400">

                <div className="choose-icon">

                    <img src="/assets/fog-img/home/insurance.png" alt="icon" />

                </div>

                <div className="choose-content">

                    <h5>Authenticity</h5>

                    <p> Our activities and services reflect rural charm and natural simplicity.</p>

                </div>

              </div>

                <div className="single-choose-box upp"data-aos="fade-down-right" data-aos-duration="1000" data-aos-delay="600">

                <div className="choose-icon">

                    <img src="/assets/fog-img/home/supporting.png" alt="icon" />

                </div>

                <div className="choose-content">

                    <h5>Family-Friendly</h5>

                    <p>  A safe and enjoyable space for visitors of all ages.</p>

                </div>

              </div>

                <div className="single-choose-box upp"data-aos="fade-down-right" data-aos-duration="1000" data-aos-delay="800">

                <div className="choose-icon">

                    <img src="/assets/fog-img/home/hiking.png" alt="icon" />

                </div>

                <div className="choose-content">

                    <h5>Adventure & Serenity</h5>

                    <p>  From thrilling outdoor activities to peaceful retreats, there’s something for everyone</p>

                </div> 

              </div>

              <div className="choose-button">

                <div className="choose-btn">

                  <a href="tel:+91 9771835358">Call Now</a>

              </div>

              

              

              

              </div>

            </div>

            <div className="col-lg-6">

                <div className="why-choose-thumb"data-aos="fade-left" data-aos-duration="1000" data-aos-delay="300">

                    <img src="/assets/fog-img/home/why.jpg" alt="thumb" />

                </div>

            </div>

          </div>

      </div>

  </div>

</section>

    

  
      <div className="call-to-action style-one">

      <div className="container">

          <div className="row align-items-center">

              <div className="col-lg-6 ">

                  <div className="call-to-content"data-aos="fade-right" data-aos-duration="2000" data-aos-delay="800">

                      <h1 className="call-to-title" style={{color: "#fffa9d"}}>Reconnect with Nature’s Essence!</h1>

                      <p className="text-white">Discover the perfect balance of tranquility and adventure at Fog Farms.<br /> Reach out to create unforgettable memories immersed in<br /> lush greenery and sustainable living. </p>

                  </div>

              </div>

              <div className="col-lg-6">

                  <div className="row form-bgg "data-aos="fade-left" data-aos-duration="2000" data-aos-delay="800">

            
      <ContactCallForm />
      





            </div> 

              </div>

          </div>

      </div>

  </div>

  
      <section className="py-5" style={{backgroundImage: "url(/assets/fog-img/home/bgthing.jpg)", backgroundSize: "cover"}}>

      <div className="container">

          <div className="row align-items-center">

              <div className="col-md-6">
                <ThingsToDoSlider />
              </div>

                <div className="col-md-6">

                    <div className="section-title mt-5 ">

              <div className="section-main-title">

                <h1 className="h1sty" >Things To Do </h1>

              </div>

              

             <div className="ulflex mt-3">

                   <ul className="thigul">

                      <li><Link href="/activities#camp">CAMPING</Link></li>

                      <li><Link href="/activities#trek">TREKKING</Link></li> 

                       <li><Link href="/activities#plantation">PLANTATION</Link></li>

                        <li><Link href="/activities#botanical">BOTANICAL TOUR</Link></li>

                         <li><Link href="/activities#karaoke">MUSICAL EVENTS</Link></li> 

                  </ul>

                   <ul className="thigul">

                          <li><Link href="/activities#yoga">YOGA SESSION</Link></li>

                           <li><Link href="/activities#karaoke"> KARAOKE NIGHT</Link></li>

                            <li><Link href="/activities#trek"> NIGHT TREK</Link></li>

                             <li><Link href="/activities#nattrek"> NATURE TREKS</Link></li>

                              <li><Link href="/activities#pet"> PET FEEDING</Link></li>

                  </ul>

             </div>

            </div>

              </div>

          </div>

      </div>

  </section>

  <section>

      <div className="gallery-area">

        <div className="container">

            <div className="row">

                <div className="col-lg-12 text-center">

                    <div className="section-title">

                      <div className="section-sub-title">

                        <h5>Gallery</h5>

                      </div>

                      <div className="section-main-title">

                        <h1 style={{color: "#1d3928"}}>A Glimpse into Sustainable Living</h1>

                      </div>

                    </div>

                </div>

                <div className="col-xl-5 col-lg-5 col-md-6">

                  <div className="gallery-thumb-box">

                      <div className="gallery-thumb">

                          <a className="popup-image" href="/assets/fog-img/bigimg/1.jpg"><img src="/assets/fog-img/gallery/1.jpg" alt="img" />

                          <div className="gallery-thumb-icon">

                            <i className="fa-solid fa-plus"></i>

                          </div>

                          </a>

                      </div>

                  </div>

                </div>

                <div className="col-xl-3 col-lg-3 col-md-6">

                  <div className="gallery-thumb-box">

                      <div className="gallery-thumb">

                          <a className="popup-image" href="/assets/fog-img/bigimg/2.jpg"><img src="/assets/fog-img/gallery/2.jpg" alt="img" />

                          <div className="gallery-thumb-icon">

                            <i className="fa-solid fa-plus"></i>

                          </div>

                          </a>

                      </div>

                  </div>

                </div>

                <div className="col-xl-4 col-lg-4 col-md-6">

                  <div className="gallery-thumb-box">

                      <div className="gallery-thumb">

                          <a className="popup-image" href="/assets/fog-img/bigimg/3.jpg"><img src="/assets/fog-img/gallery/3.jpg" alt="img" />

                          <div className="gallery-thumb-icon">

                            <i className="fa-solid fa-plus"></i>

                          </div>

                          </a>

                      </div>

                  </div>

                </div>

                

              

                <div className="col-xl-3 col-lg-3 col-md-6">

                  <div className="gallery-thumb-box">

                      <div className="gallery-thumb">

                          <a className="popup-image" href="/assets/fog-img/bigimg/4.jpg"><img src="/assets/fog-img/gallery/4.jpg" alt="img" />

                          <div className="gallery-thumb-icon">

                            <i className="fa-solid fa-plus"></i>

                          </div>

                          </a>

                      </div>

                  </div>

                </div>

                <div className="col-xl-4 col-lg-4 col-md-6">

                  <div className="gallery-thumb-box">

                      <div className="gallery-thumb">

                          <a className="popup-image" href="/assets/fog-img/bigimg/5.jpg"><img src="/assets/fog-img/gallery/5.jpg" alt="img" />

                          <div className="gallery-thumb-icon">

                            <i className="fa-solid fa-plus"></i>

                          </div>

                          </a>

                      </div>

                  </div>

                </div>

                <div className="col-xl-5 col-lg-5 col-md-6">

                  <div className="gallery-thumb-box">

                      <div className="gallery-thumb">

                          <a className="popup-image" href="/assets/fog-img/bigimg/6.jpg"><img src="/assets/fog-img/gallery/6.jpg" alt="img" />

                          <div className="gallery-thumb-icon">

                            <i className="fa-solid fa-plus"></i>

                          </div>

                          </a>

                      </div>

                  </div>

                </div>

                

                

                <div className="col-xl-5 col-lg-5 col-md-6">

                  <div className="gallery-thumb-box">

                      <div className="gallery-thumb">

                          <a className="popup-image" href="/assets/fog-img/bigimg/7.jpg"><img src="/assets/fog-img/gallery/7.jpg" alt="img" />

                          <div className="gallery-thumb-icon">

                            <i className="fa-solid fa-plus"></i>

                          </div>

                          </a>

                      </div>

                  </div>

                </div>

                <div className="col-xl-3 col-lg-3 col-md-6">

                  <div className="gallery-thumb-box">

                      <div className="gallery-thumb">

                          <a className="popup-image" href="/assets/fog-img/bigimg/8.jpg"><img src="/assets/fog-img/gallery/8.jpg" alt="img" />

                          <div className="gallery-thumb-icon">

                            <i className="fa-solid fa-plus"></i>

                          </div>

                          </a>

                      </div>

                  </div>

                </div>

                <div className="col-xl-4 col-lg-4 col-md-6">

                  <div className="gallery-thumb-box">

                      <div className="gallery-thumb">

                          <a className="popup-image" href="/assets/fog-img/bigimg/9.jpg"><img src="/assets/fog-img/gallery/9.jpg" alt="img" />

                          <div className="gallery-thumb-icon">

                            <i className="fa-solid fa-plus"></i>

                          </div>

                          </a>

                      </div>

                  </div>

                </div>

                <div className="col-xl-3 col-lg-3 col-md-6">

                  <div className="gallery-thumb-box">

                      <div className="gallery-thumb">

                          <a className="popup-image" href="/assets/fog-img/bigimg/10.jpg"><img src="/assets/fog-img/gallery/10.jpg" alt="img" />

                          <div className="gallery-thumb-icon">

                            <i className="fa-solid fa-plus"></i>

                          </div>

                          </a>

                      </div>

                  </div>

                </div>

                <div className="col-xl-4 col-lg-4 col-md-6">

                  <div className="gallery-thumb-box">

                      <div className="gallery-thumb">

                          <a className="popup-image" href="/assets/fog-img/bigimg/11.jpg"><img src="/assets/fog-img/gallery/11.jpg" alt="img" />

                          <div className="gallery-thumb-icon">

                            <i className="fa-solid fa-plus"></i>

                          </div>

                          </a>

                      </div>

                  </div>

                </div>

                <div className="col-xl-5 col-lg-5 col-md-6">

                  <div className="gallery-thumb-box">

                      <div className="gallery-thumb">

                          <a className="popup-image" href="/assets/fog-img/bigimg/12.jpg"><img src="/assets/fog-img/gallery/12.jpg" alt="img" />

                          <div className="gallery-thumb-icon">

                            <i className="fa-solid fa-plus"></i>

                          </div>

                          </a>

                      </div>

                  </div>

                </div>

                

                

                

                <div className="col-xl-3 col-lg-3 col-md-6">

                  <div className="gallery-thumb-box">

                      <div className="gallery-thumb">

                          <a className="popup-image" href="/assets/fog-img/bigimg/13.jpg"><img src="/assets/fog-img/gallery/13.jpg" alt="img" />

                          <div className="gallery-thumb-icon">

                            <i className="fa-solid fa-plus"></i>

                          </div>

                          </a>

                      </div>

                  </div>

                </div>

                <div className="col-xl-4 col-lg-4 col-md-6">

                  <div className="gallery-thumb-box">

                      <div className="gallery-thumb">

                          <a className="popup-image" href="/assets/fog-img/bigimg/14.jpg"><img src="/assets/fog-img/gallery/14.jpg" alt="img" />

                          <div className="gallery-thumb-icon">

                            <i className="fa-solid fa-plus"></i>

                          </div>

                          </a>

                      </div>

                  </div>

                </div>

                <div className="col-xl-5 col-lg-5 col-md-6">

                  <div className="gallery-thumb-box">

                      <div className="gallery-thumb">

                          <a className="popup-image" href="/assets/fog-img/bigimg/15.jpg"><img src="/assets/fog-img/gallery/15.jpg" alt="img" />

                          <div className="gallery-thumb-icon">

                            <i className="fa-solid fa-plus"></i>

                          </div>

                          </a>

                      </div>

                  </div>

                </div>

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                

                   <div className="choose-btn text-end">

                  <Link href="/gallery">View More </Link>

              </div>

            </div>

        </div>

    </div>

 

  </section>

  

  
      <TestimonialSlider />
    </>
  );
}

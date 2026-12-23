import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Activities | Fog Farms Organic",
};

export default function Page() {
  return (
    <>
      <section>
    <div className="activities"> 
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="breadcumb-content text-center">
                      <h4>Activities</h4>
                      <ul className="breadcumb-list">
                        <li><Link href="/">Home</Link></li>
                        <li className="list-arrow">I</li>
                        <li>Activities</li> 
                      </ul>
                    </div>
                </div>
            </div>
        </div> 
    </div>
</section> 
<section className="py-5">

    <div className="container">

        <div className="row">

            <div className="col-12">

               <div className="section-title text-center">

                    <div className="section-main-title">

                        <h1>Call Now</h1>

                    </div>

                </div>

            </div>

            <div className="col-12">

                <form id="callNowForm" noValidate>

                    <div className="justify-content-center enquiry">

                        <input type="text" placeholder="Name" name="name" id="call_name" required className="cuinput" />

                        <div id="error_call_name" className="text-danger mt-1"></div>



                        <input type="text" placeholder="Mobile No" name="mobile" id="call_mobile" required className="cuinput" />

                        <div id="error_call_mobile" className="text-danger mt-1"></div>



                        <input type="text" placeholder="City" name="city" id="call_city" required className="cuinput" />

                        <div id="error_call_city" className="text-danger mt-1"></div>



                        <input type="email" placeholder="Email" name="email" id="call_email" required className="cuinput" />

                        <div id="error_call_email" className="text-danger mt-1"></div>



                        <button type="submit" id="call_btn" className="enbtn">Call Now</button>

                    </div>

                    <div id="call_response" className="mt-3"></div>

                </form>

            </div>

        </div>

    </div>

</section>












<section  >
    <div className="container">
        <div className="row text-center">
            <div className="col-12 mt-5"  data-aos="fade-down"  data-aos-delay="300">
                    <div className="section-main-title">
                    <h2>Activities at Fog Farms Organic</h2>
                  </div>
                  <div>
                      <p className="mt-3">At Fog Farms Organic, we offer a variety of engaging activities that bring guests closer to nature<br /> while promoting sustainability and well-being. These activities are designed to provide meaningful experiences that<br /> rejuvenate the mind, body, and spirit.</p>
                  </div>
            </div>
        </div>
    </div>
</section>
<section className="py-5">
    <div className="container">
        <div className="row align-items-center ">
                <div className="col-md-6 col-lg-6 mt-5 " id="camp"  data-aos="fade-down"  data-aos-delay="300">
                   <div>
                       <img src="/assets/fog-img/bigimg/activities.jpg"className="img-fluid" />
                   </div>
            </div>
            <div className="col-md-6 col-lg-6 mt-5"  data-aos="fade-down"  data-aos-delay="300">
                    <div className="section-main-title">
                        <h1 className="h1sty">01</h1> 
                    <h2>Camping</h2>
                  </div>
                  <div>
                      <p className="mt-3">Embark on a captivating camping adventure by setting up your tent amidst the scenic beauty of our farm, and immerse yourself in the tranquility of starlit nights and peaceful mornings. Experience the thrill of outdoor living, bond with loved ones around a campfire, and create unforgettable memories under the open sky.</p>
                  </div>
            </div>
            
              
            <div className="col-md-6 col-lg-6 mt-5 "id="nattrek"  data-aos="fade-down"  data-aos-delay="300">
                    <div className="section-main-title">
                        <h1 className="h1sty">02</h1> 
                    <h2>Nature Treks</h2>
                  </div>
                  <div>
                      <p className="mt-3">Embark on guided nature treks through lush greenery, breathing in fresh air and admiring the scenic beauty around you. These treks offer a chance to reconnect with the natural world, explore diverse landscapes, and embrace the tranquility of untouched surroundings, making it an ideal activity for relaxation and rejuvenation.</p>
                  </div>
            </div>
              <div className="col-md-6 col-lg-6 mt-5"  data-aos="fade-down"  data-aos-delay="300">
                   <div>
                       <img src="/assets/fog-img/bigimg/naturetrek.png"className="img-fluid" />
                   </div>
            </div>
            
            
                            <div className="col-md-6 col-lg-6 mt-5"  data-aos="fade-down"  data-aos-delay="300">
                   <div>
                       <img src="/assets/fog-img/bigimg/nighttrek.png"className="img-fluid" />
                   </div>
            </div>
            <div className="col-md-6 col-lg-6 mt-5" id="trek" data-aos="fade-down"  data-aos-delay="300">
                    <div className="section-main-title">
                        <h1 className="h1sty">03</h1> 
                    <h2>Night Trek</h2>
                  </div>
                  <div>
                      <p className="mt-3">Experience the thrill of a night trek under the starlit sky, where every step is an adventure. Listen to nocturnal sounds, enjoy the cool breeze, and discover a different side of nature. It’s a magical journey that combines excitement and serenity, leaving you with memories to treasure forever.</p>
                  </div>
            </div>
            
             <div className="col-md-6 col-lg-6 mt-5"id="karaoke"  data-aos="fade-down"  data-aos-delay="300">
                    <div className="section-main-title">
                        <h1 className="h1sty">04</h1> 
                    <h2>Karaoke Night</h2>
                  </div>
                  <div>
                      <p className="mt-3">Unwind after a day of adventure with a lively karaoke night under the stars. Sing your favorite tunes, bond with friends and family, and create joyous memories in a fun-filled, relaxed environment. The combination of music and nature makes it a unique, heartwarming experience for everyone.</p>
                  </div>
            </div>
              <div className="col-md-6 col-lg-6 mt-5"  data-aos="fade-down"  data-aos-delay="300">
                   <div>
                       <img src="/assets/fog-img/bigimg/karokay.png"className="img-fluid" />
                   </div>
            </div>
            
            
                <div className="col-md-6 col-lg-6 mt-5"  data-aos="fade-down"  data-aos-delay="300">
                   <div>
                       <img src="/assets/fog-img/bigimg/yoga.png"className="img-fluid" />
                   </div>
            </div>
            <div className="col-md-6 col-lg-6 mt-5" id="yoga" data-aos="fade-down"  data-aos-delay="300">
                    <div className="section-main-title">
                        <h1 className="h1sty">05</h1> 
                    <h2>Yoga session</h2>
                  </div>
                  <div>
                      <p className="mt-3">Find your inner peace with calming yoga sessions amidst serene natural surroundings. These sessions promote mindfulness, enhance flexibility, and reduce stress. Practicing yoga in the lap of nature amplifies its benefits, connecting you with your breath, body, and the tranquil environment around you.</p>
                  </div>
            </div>
            
              
            <div className="col-md-6 col-lg-6 mt-5"id="pet"  data-aos="fade-down"  data-aos-delay="300">
                    <div className="section-main-title">
                        <h1 className="h1sty">06</h1> 
                    <h2>Pet feeding</h2>
                  </div>
                  <div>
                      <p className="mt-3">Delight in the heartwarming experience of feeding friendly farm animals. Interact with them closely and feel the joy of connecting with nature’s creatures. It’s an enriching activity that brings happiness to both visitors and animals, fostering compassion and a deeper appreciation for life on the farm.</p>
                  </div>
            </div>
              <div className="col-md-6 col-lg-6 mt-5"  data-aos="fade-down"  data-aos-delay="300">
                   <div>
                       <img src="/assets/fog-img/bigimg/pet.png"className="img-fluid" />
                   </div>
            </div>
            
            
            
                <div className="col-md-6 col-lg-6 mt-5"  data-aos="fade-down"  data-aos-delay="300">
                   <div>
                       <img src="/assets/fog-img/bigimg/cycaling.png"className="img-fluid" />
                   </div>
            </div>
            <div className="col-md-6 col-lg-6 mt-5" id="cycle" data-aos="fade-down"  data-aos-delay="300">
                    <div className="section-main-title">
                        <h1 className="h1sty">07</h1> 
                    <h2>Cycling</h2>
                  </div>
                  <div>
                      <p className="mt-3">Explore scenic trails on a refreshing cycling adventure, soaking in the beauty of the landscape. Feel the breeze, enjoy the sights, and reconnect with nature while staying active. This eco-friendly activity combines fitness and exploration, offering a perfect way to unwind and recharge.</p>
                  </div>
            </div>
            
              <div className="col-md-6 col-lg-6 mt-5" id="botanical" data-aos="fade-down"  data-aos-delay="300">
                    <div className="section-main-title">
                        <h1 className="h1sty">08</h1> 
                    <h2> Botanical</h2>
                  </div>
                  <div>
                      <p className="mt-3">Discover the wonders of nature on a guided botanical tour, learning about diverse plant species and their significance. This educational journey through lush greenery offers insights into the beauty and importance of biodiversity, inspiring a deeper connection with the natural world.</p>
                  </div>
            </div>
              <div className="col-md-6 col-lg-6 mt-5"  data-aos="fade-down"  data-aos-delay="300">
                   <div>
                       <img src="/assets/fog-img/bigimg/botanical.png"className="img-fluid" />
                   </div>
            </div>
            
                <div className="col-md-6 col-lg-6 mt-5"  data-aos="fade-down"  data-aos-delay="300">
                   <div>
                       <img src="/assets/fog-img/bigimg/plantation.png"className="img-fluid" />
                   </div>
            </div>
            <div className="col-md-6 col-lg-6 mt-5" id="plantation" data-aos="fade-down"  data-aos-delay="300">
                    <div className="section-main-title">
                        <h1 className="h1sty">09</h1> 
                    <h2>Plantation</h2>
                  </div>
                  <div>
                      <p className="mt-3">Make a meaningful contribution to the planet by participating in tree plantation activities. Planting trees not only enhances the environment but also leaves a lasting impact on future generations. It’s a fulfilling activity that combines sustainability with personal growth, promoting a greener, healthier world.</p>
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

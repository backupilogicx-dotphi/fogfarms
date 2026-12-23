import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Corporate Programs | Fog Farms Organic",
};

export default function Page() {
  return (
    <>
      <section>
    <div className="corpo"> 
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="breadcumb-content text-center">
                      <h4>Corporate Programs</h4>
                      <ul className="breadcumb-list">
                        <li><Link href="/">Home</Link></li>
                        <li className="list-arrow">I</li>
                        <li>Corporate Programs</li>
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












<section>
    <div className="about-area inner pb-5">
    <div className="container">
        <div className="row align-items-center">
            <div className="col-lg-6" data-aos="fade-right"  data-aos-delay="300">
                <div className="">
                    <img src="/assets/fog-img/bigimg/corprogram.webp" alt="thumb" className="img-fluid" />
                </div> 
            </div>
            <div className="col-lg-6">
              <div className="section-title mx-3" data-aos="fade-left"  data-aos-delay="300">
                  <div className="section-main-title">
                    <h1>Corporate Programs At Fog Farms Organic</h1>
                    <h4>Nurturing Sustainability and Team Well-being</h4>
                  </div>
                  <div className="section-desc">
                      <p>Fog Farms Organic offers corporate programs focused on sustainability, team building, and wellness in a natural, eco-friendly setting. These programs help companies strengthen employee connections, promote environmental responsibility, and enhance well-being through nature and sustainable practices.</p>
                      <h5>Our corporate programs include:</h5>
                      <ul>
                          <li><strong>Team Building:</strong> Outdoor challenges, nature walks, and farm workshops to boost teamwork and leadership.</li>
                           <li><strong>Sustainability Workshops:</strong> Hands-on learning about eco-friendly practices and organic farming</li>
                            <li><strong>Wellness Retreats: </strong>Yoga, meditation, and mindfulness for stress relief and mental clarity.</li>
                            <li><strong>Eco-Friendly Initiatives:</strong> Participate in tree planting, composting, and promoting biodiversity.</li>
                            <li><strong>Reconnecting with Nature:</strong> A peaceful escape to disconnect and rejuvenate in nature.</li>
                             
                      </ul>
                   
                     
                  </div>
              </div>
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

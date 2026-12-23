import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Education & Training Activities | Fog Farms Organic",
};

export default function Page() {
  return (
    <>
      <section>
    <div className="breadcumb-area-1"> 
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="breadcumb-content text-center">
                      <h4>Training Activities</h4>
                      <ul className="breadcumb-list">
                        <li><Link href="/">Home</Link></li>
                        <li className="list-arrow">I</li>
                        <li>Training Activities</li>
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
                    <img src="/assets/fog-img/bigimg/edutrain.webp" alt="thumb" className="img-fluid" />
                </div> 
            </div>
            <div className="col-lg-6">
              <div className="section-title mx-3" data-aos="fade-left"  data-aos-delay="300">
                  <div className="section-main-title">
                    <h1>Discover Education Beyond The Classroom</h1>
                  </div>
                  <div className="section-desc">
                      <p>Step into a world where nature becomes your classroom. Our outdoor educational and training activities are designed to inspire, educate, and develop skills in the most serene and engaging environment.</p>
                      <p><strong>Experience the perfect blend of learning and adventure as you:</strong></p>
                    <div >
                          <ul className="mx-3">
                          <li>Participate in interactive sessions amidst breathtaking landscapes.</li>
                           <li>Develop teamwork, problem-solving, and leadership skills through group activities.</li>
                            <li>Gain practical knowledge and life skills directly from nature.</li>
                             
                      </ul>
                    </div>
                      <p className="section-desc">Whether it’s for students, professionals, or enthusiasts, our programs are tailored to provide a transformative learning experience. Discover how the great outdoors can spark creativity, foster growth, and leave a lasting impact.</p>
                      <h4>Join us to learn, explore, and grow in harmony with nature!</h4>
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

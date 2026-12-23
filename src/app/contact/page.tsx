import type { Metadata } from "next";
import Link from "next/link";
import ContactPageForm from "@/components/ContactPageForm";

export const metadata: Metadata = {
  title: "Contact Us | Fog Farms Organic",
};

export default function ContactPage() {
  return (
    <>
      <section>
    <div className="breadcumb-area-1"> 
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="breadcumb-content text-center">
                      <h4>Contact Us</h4>
                      <ul className="breadcumb-list">
                        <li><Link href="/">Home</Link></li>
                        <li className="list-arrow">I</li>
                        <li>Contact Us</li>m
                      </ul>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<section>
    <div className="contact-section">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="section-title"data-aos="fade-down" data-aos-duration="1000" data-aos-delay="100">
              <div className="section-sub-title">
                <h5>contact Information</h5>
              </div>
              <div className="section-main-title">
                <h1>Get in Touch Feedback</h1>
              </div>
            </div>
            <div className="row contact-address">
              <div className="col-lg-5 col-md-5 col-sm-5">
                <div className="contact-address"data-aos="fade-right" data-aos-duration="1000" data-aos-delay="200">
                  <div className="single-contact-box">
                    <div className="contact-icon">
                      <i className="bi bi-telephone"></i>
                    </div>
                    <div className="contact-info">
                      <div className="contact-title">
                        <h5>Call Us</h5>
                      </div>
                      <div className="contact-addres">
                        <p><a href="tel:+91 9771835358">+91 9771835358</a></p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-7 col-md-7 col-sm-7">
                <div className="contact-address"data-aos="fade-right" data-aos-duration="1000" data-aos-delay="400">
                  <div className="single-contact-box">
                    <div className="contact-icon">
                      <i className="fa-regular fa-envelope"></i>
                    </div>
                    <div className="contact-info">
                      <div className="contact-title">
                        <h5>Email</h5>
                      </div>
                      <div className="contact-addres">
                        <p><a href="mailto:futureofgardening@gmail.com">futureofgardening@gmail.com</a></p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-12 col-md-6">
              <div className="contact-address line" data-aos="fade-right" data-aos-duration="1000" data-aos-delay="600">
                <div className="single-contact-box">
                  <div className="contact-icon">
                    <i className="fa-solid fa-location-dot"></i>
                  </div>
                  <div className="contact-info">
                    <div className="contact-title">
                      <h5>Location</h5>
                    </div>
                    <div className="contact-addres">
                      <p> <strong>Headquarters:</strong> Sakur, Igatpuri, Nashik, Maharashtra- 422502</p>  
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-12 col-md-6" data-aos="fade-down" data-aos-duration="2000" data-aos-delay="600">
              <div className="google-map">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15016.292715428155!2d73.75756950061785!3d19.794494403786246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdd97c2ba261c43%3A0x1b13563bef7585c3!2sFog%20Farms%20Organic%2C%20Farm%20Stay%20%26%20Camping!5e0!3m2!1sen!2sin!4v1736243445576!5m2!1sen!2sin" width="600" height="450" style={{border: "0"}} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="row form-bg" data-aos="fade-right" data-aos-duration="1000" data-aos-delay="600">
             <ContactPageForm />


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

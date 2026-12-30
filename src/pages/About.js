import React from "react";
import Services from "./Servicesabout";
import VisionMission from "../components/VisionMission";

const About = () => {
  return (
    <>
      <section className="page-header">
        <div
          className="page-header__bg"
          style={{
            backgroundImage:
              "url(/images/page-header-bg.jpeg)",
          }}
        ></div>

        <div className="container">
          <div className="page-header__inner">
            <h3>About Us</h3>
          </div>
        </div>
      </section>

      <section className="about-one">
        <div className="container">
          <div className="row">

            <div className="col-xl-6">
              <div>

  <div className="about-one__img">
                    <img
                      src="/images/about.png"
                      alt="Pune Mumbai Cab Services"
                    />
                  </div>

              </div>
            </div>

            <div className="col-xl-6">
              <div className="about-one__right">

                <div className="section-title text-left sec-title-animation animation-style1">

                  <div className="section-title__tagline-box">

                   

                    <span className="section-title__tagline">
                      About Pune Mumbai Cab Services
                    </span>

                  </div>

                  <h2 className="section-title__title title-animation">
                    Your Trusted Travel Partner for Pune,
                    Mumbai & Airport Cab Services
                  </h2>

                </div>

                <p className="about-one__text-1">
                  Connecting Two Cities with Comfort,
                  Convenience & Reliable Cab Services.
                </p>

                <p className="about-one__text-2">
                  Pune Mumbai Cab Services is a Pune-based cab
                  service provider located in Bhugaon, offering
                  convenient transportation solutions for Pune
                  to Mumbai cabs, Mumbai to Pune cabs, daily
                  intercity travel, one-way taxi bookings and
                  round-trip journeys. We focus on comfortable
                  travel, professional service and personalized
                  booking assistance for every passenger.
                </p>

                <p className="about-one__text-2">
                  Whether you are travelling to Mumbai
                  International Airport, Navi Mumbai
                  International Airport, Pune Airport or
                  popular business destinations, our diverse
                  fleet includes Swift Dzire, Maruti Ertiga,
                  Toyota Rumion, Kia Carens, Toyota Innova,
                  Innova Crysta, Force Urbania, Tempo Traveller
                  and Mini Bus for individual, family,
                  corporate and group travel requirements.
                </p>

              

                <div className="about-one__btn-box-and-call-box">

                  <div className="about-one__btn-box">
                    <a
                      href="/our-fleet"
                      className="about-one__btn thm-btn"
                    >
                      Explore Our Fleet
                      <span className="fas fa-arrow-right"></span>
                    </a>
                  </div>

                  <div className="about-one__call-box">

                    <div className="about-one__call-box-icon">
                      <span className="icon-call-2"></span>
                    </div>

                    <div className="about-one__call-box-content">
                      <p>Call for Cab Booking</p>

                      <h4 className="text-dark">
                        <a href="tel:+919850922035" className="text-dark">
                          +91 9850922035
                        </a>
                      </h4>
                    </div>

                  </div>

                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      <Services />

      <VisionMission />
    </>
  );
};

export default About;
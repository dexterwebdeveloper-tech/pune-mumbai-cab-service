import React from "react";

const About = () => {
  return (
    <section
      className="about-one p-0 py-2"
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "100%",
        overflowX: "clip",
      }}
    >
      <div className="container">
        <div className="row align-items-center">

          <div className="col-12 col-md-6 col-xl-6 ">
              <div className="about-one__img">
                  <img
                    src="/images/about.png"
                    alt="Pune Mumbai Cab Services"
                  />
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
                  Your Trusted Pune Mumbai Travel Partner
                </h2>

              </div>

              <p className="about-one__text-1">
                Two Cities, One Comfortable Journey.
                <br />
                Travel Better With Us.
              </p>

              <p className="about-one__text-2">
                Pune Mumbai Cab Services offers comfortable and
                convenient Pune to Mumbai cabs, Mumbai to Pune cabs,
                daily cab services and airport transfers. Based in
                Bhugaon, Pune, we provide flexible one-way and
                round-trip cab bookings for families, business
                travellers and corporate customers.
              </p>

              <p className="about-one__text-2">
                Choose from Sedan, Ertiga, Kia Carens, Innova Crysta
                and other vehicle options for Mumbai Airport,
                Navi Mumbai Airport and intercity journeys with
                professional drivers and doorstep pickup.
              </p>

           

              <div className="about-one__btn-box-and-call-box">

                <div className="about-one__btn-box">
                  <a
                    href="/about-us"
                    className="about-one__btn thm-btn"
                  >
                    Discover More
                    <span className="fas fa-arrow-right"></span>
                  </a>
                </div>

                <div className="about-one__call-box">

                  <div className="about-one__call-box-icon">
                    <span className="icon-call-2"></span>
                  </div>

                  <div className="about-one__call-box-content">
                    <p>Call for Cab Booking</p>

                    <h4>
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
  );
};

export default About;
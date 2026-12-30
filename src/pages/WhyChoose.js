import React from "react";

const WhyChoose = () => {
  const chooseItems = [
    {
      icon: "icon-range",
      title: "Easy & Fast Cab Booking",
      description:
        "Book Pune to Mumbai and Mumbai to Pune cabs easily with flexible travel schedules, convenient booking options and personalized assistance.",
      button: "Book Your Cab",
      link: "/enquiry",
      animation: "fadeInUp",
      delay: "100ms",
    },
    {
      icon: "icon-car-insurance",
      title: "Multiple Pickup Locations",
      description:
        "Enjoy convenient doorstep pickup and drop services across Pune, Mumbai, Thane, Navi Mumbai and major airports for comfortable intercity journeys.",
      button: "Explore Services",
      link: "/pune-to-mumbai-cabs",
      animation: "fadeInUp",
      delay: "300ms",
    },
    {
      icon: "icon-rating",
      title: "Comfort & Customer Care",
      description:
        "Travel comfortably with professional drivers, suitable vehicle options and dedicated customer assistance for family trips, business journeys and airport transfers.",
      button: "Explore Our Fleet",
      link: "/our-fleet",
      animation: "fadeInUp",
      delay: "500ms",
    },
  ];

  return (
    <section
      className="why-choose-one p-0 py-2"
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "100%",
        overflowX: "clip",
      }}
    >
      <div className="why-choose-one__shape-1"></div>
      <div className="why-choose-one__shape-2"></div>

      <div className="container">

        <div className="section-title text-center sec-title-animation animation-style2">

          <div className="section-title__tagline-box justify-content-center">

           

            <span className="section-title__tagline">
              Why Choose Pune Mumbai Cab Services
            </span>

          </div>

          <h2 className="section-title__title title-animation">
            Comfortable Journeys, Reliable Service <br />
            & Convenient Cab Booking
          </h2>

        </div>

        <div
          className="row justify-content-center"
          style={{
            alignItems: "stretch",
          }}
        >

          {chooseItems.map((item, index) => (
            <div
              className={`col-xl-4 col-lg-6 col-md-6 wow ${item.animation}`}
              data-wow-delay={item.delay}
              data-wow-duration="1500ms"
              key={index}
              style={{
                display: "flex",
                minWidth: "0",
                maxWidth: "100%",
              }}
            >

              <div
                className="why-choose-one__single"
                style={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  flex: "1",
                }}
              >

                <div className="why-choose-one__icon">
                  <span className={item.icon}></span>
                </div>

                <div
                  className="why-choose-one__single-inner"
                  style={{
                    flex: "1",
                  }}
                >

                  <h3 className="why-choose-one__title">
                    {item.title}
                  </h3>

                  <p className="why-choose-one__text">
                    {item.description}
                  </p>

                </div>

                <div className="why-choose-one__btn-box">

                  <a
                    href={item.link}
                    className="thm-btn"
                  >
                    {item.button}
                    <span className="fas fa-arrow-right"></span>
                  </a>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default WhyChoose;
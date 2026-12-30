import React from "react";

const Services = () => {
  const services = [
    {
      icon: "icon-car",
      title: "Pune to Mumbai Cabs",
      description:
        "Book comfortable Pune to Mumbai cabs with professional drivers, doorstep pickup and flexible travel options.",
      link: "/pune-to-mumbai-cabs",
      animation: "fadeInUp",
      delay: "100ms",
    },
    {
      icon: "icon-taxi",
      title: "Mumbai to Pune Cabs",
      description:
        "Enjoy convenient Mumbai to Pune cab journeys with comfortable vehicles, doorstep pickup and easy booking.",
      link: "/mumbai-to-pune-cabs",
      animation: "fadeInUp",
      delay: "300ms",
    },
    {
      icon: "icon-sport-car-1",
      title: "Mumbai Airport Cabs",
      description:
        "Book convenient Mumbai and Navi Mumbai Airport transfers with comfortable vehicles and flexible pickup schedules.",
      link: "/pune-to-mumbai-airport-cab",
      animation: "fadeInUp",
      delay: "500ms",
    },
    {
      icon: "icon-car-insurance",
      title: "Pune Mumbai Daily Cabs",
      description:
        "Enjoy comfortable daily Pune Mumbai cab services for business meetings, office travel and family journeys.",
      link: "/pune-mumbai-daily-cab-service",
      animation: "fadeInUp",
      delay: "700ms",
    },
  ];

  return (
    <section
      className="services-one p-0 py-2"
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "100%",
        overflowX: "clip",
      }}
    >
      <div className="services-one__shape-1"></div>
      <div className="services-one__shape-2"></div>

      <div className="container">
        <div className="section-title text-center sec-title-animation animation-style1">

          <div className="section-title__tagline-box justify-content-center">

            <div className="section-title__tagline-shape">
              <img
                src="/assets/images/shapes/section-title-tagline-shape-2.png"
                alt=""
              />
            </div>

            <span className="section-title__tagline">
              Explore Our Cab Services
            </span>

          </div>

          <h2 className="section-title__title title-animation">
            Premium Pune Mumbai <br />
            Cab Services
          </h2>

        </div>

        <div
          className="row"
          style={{
            alignItems: "stretch",
          }}
        >
          {services.map((service, index) => (
            <div
              className={`col-xl-3 col-lg-6 col-md-6 wow ${service.animation}`}
              data-wow-delay={service.delay}
              data-wow-duration="1500ms"
              key={index}
              style={{
                maxWidth: "100%",
                minWidth: "0",
                display: "flex",
              }}
            >
              <div
                className="services-one__single"
                style={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  flex: "1",
                }}
              >
                <div className="services-one__single-shape-1"></div>
                <div className="services-one__single-shape-2"></div>
                <div className="services-one__single-shape-3"></div>

                <div className="services-one__count"></div>

                <div className="services-one__icon">
                  <span className={service.icon}></span>
                </div>

                <h3
                  className="services-one__title"
                  style={{
                    minHeight: "56px",
                  }}
                >
                  <a href={service.link}>
                    {service.title}
                  </a>
                </h3>

                <p
                  className="services-one__text"
                  style={{
                    flex: "1",
                  }}
                >
                  {service.description}
                </p>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
import React from "react";

const Services = () => {
  return (
    <section className="services-one p-0 py-2">
      <div className="services-one__shape-1"></div>
      <div className="services-one__shape-2"></div>

      <div className="container">

        <div className="section-title text-center sec-title-animation animation-style1">

          <div className="section-title__tagline-box justify-content-center">

            <div className="section-title__tagline-shape">
              <img
                src="/assets/images/shapes/section-title-tagline-shape-1.png"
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

        <div className="row">

          <div
            className="col-xl-3 col-lg-6 col-md-6 wow fadeInLeft"
            data-wow-delay="100ms"
            data-wow-duration="1500ms"
          >
            <div className="services-one__single">

              <div className="services-one__single-shape-1"></div>
              <div className="services-one__single-shape-2"></div>
              <div className="services-one__single-shape-3"></div>
              <div className="services-one__count"></div>

              <div className="services-one__icon">
                <span className="icon-car"></span>
              </div>

              <h3 className="services-one__title">
                <a href="/pune-to-mumbai-cabs">
                  Pune to Mumbai Cabs
                </a>
              </h3>

              <p className="services-one__text">
                Comfortable Pune to Mumbai cab journeys with
                professional drivers, doorstep pickup and
                flexible booking options.
              </p>

            </div>
          </div>

          <div
            className="col-xl-3 col-lg-6 col-md-6 wow fadeInLeft"
            data-wow-delay="300ms"
            data-wow-duration="1500ms"
          >
            <div className="services-one__single">

              <div className="services-one__single-shape-1"></div>
              <div className="services-one__single-shape-2"></div>
              <div className="services-one__single-shape-3"></div>
              <div className="services-one__count"></div>

              <div className="services-one__icon">
                <span className="icon-taxi"></span>
              </div>

              <h3 className="services-one__title">
                <a href="/mumbai-to-pune-cabs">
                  Mumbai to Pune Cabs
                </a>
              </h3>

              <p className="services-one__text">
                Convenient Mumbai to Pune cab journeys with
                comfortable vehicles, doorstep pickup and
                flexible travel options.
              </p>

            </div>
          </div>

          <div
            className="col-xl-3 col-lg-6 col-md-6 wow fadeInRight"
            data-wow-delay="500ms"
            data-wow-duration="1500ms"
          >
            <div className="services-one__single">

              <div className="services-one__single-shape-1"></div>
              <div className="services-one__single-shape-2"></div>
              <div className="services-one__single-shape-3"></div>
              <div className="services-one__count"></div>

              <div className="services-one__icon">
                <span className="icon-sport-car-1"></span>
              </div>

              <h3 className="services-one__title">
                <a href="/pune-to-mumbai-airport-cab">
                  Mumbai Airport Cabs
                </a>
              </h3>

              <p className="services-one__text">
                Convenient Mumbai and Navi Mumbai Airport
                pickup and drop services with comfortable
                vehicles and drivers.
              </p>

            </div>
          </div>

          <div
            className="col-xl-3 col-lg-6 col-md-6 wow fadeInRight"
            data-wow-delay="700ms"
            data-wow-duration="1500ms"
          >
            <div className="services-one__single">

              <div className="services-one__single-shape-1"></div>
              <div className="services-one__single-shape-2"></div>
              <div className="services-one__single-shape-3"></div>
              <div className="services-one__count"></div>

              <div className="services-one__icon">
                <span className="icon-car-insurance"></span>
              </div>

              <h3 className="services-one__title">
                <a href="/pune-mumbai-daily-cab-service">
                  Pune Mumbai Daily Cabs
                </a>
              </h3>

              <p className="services-one__text">
                Comfortable daily Pune Mumbai cab services
                for office travel, business meetings, family
                trips and regular journeys.
              </p>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Services;
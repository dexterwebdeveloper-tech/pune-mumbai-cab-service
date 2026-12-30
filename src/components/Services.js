import React from "react";
import "./Services.css";

const servicesData = [
  {
    id: 1,
    title: "24/7 Pune Mumbai Cab Service",
    image: "/images/Sevices/24-7-Available-Cab-Service.jpg",
    icon: "fas fa-clock",
    category: "ROUND THE CLOCK",
    description:
      "Plan your Pune to Mumbai or Mumbai to Pune journey with Pune Mumbai Cab Services. Enquire about round-the-clock cab booking assistance for early morning departures, late-night airport transfers, daily intercity travel and scheduled pickup and drop services.",
  },
  {
    id: 2,
    title: "Corporate Employee Cab Service",
    image: "/images/Sevices/Corporate-Employee-cab.jpg",
    icon: "fas fa-building",
    category: "CORPORATE TRANSPORTATION",
    description:
      "Simplify your business travel with Pune Mumbai corporate cab services for employee pickup and drop, executive airport transfers, business meetings, office transportation and regular intercity journeys. Explore customized daily and monthly car rental options for your organization.",
  },
  {
    id: 3,
    title: "Mumbai Airport Cab Service",
    image: "/images/Sevices/mumbai-airport-cab.jpg",
    icon: "fas fa-plane-departure",
    category: "AIRPORT PICKUP & DROP",
    description:
      "Enjoy convenient airport transportation with Pune Mumbai Cab Services. Book suitable cabs for Pune to Mumbai Airport, Mumbai Airport to Pune, Navi Mumbai International Airport transfers and domestic or international flight pickup and drop requirements.",
  },
  {
    id: 4,
    title: "Mumbai to Pune Cab Service",
    image: "/images/Sevices/mumbai-service-cab.jpg",
    icon: "fas fa-city",
    category: "DAILY INTERCITY CABS",
    description:
      "Travel comfortably from Mumbai, Thane, Navi Mumbai and Panvel to Pune with convenient one-way and round-trip cab booking options. Choose suitable vehicles for doorstep pickup, business travel, family journeys and daily Mumbai Pune transportation.",
  },
  {
    id: 5,
    title: "Online Cab Booking Service",
    image: "/images/Sevices/Online-Cab-Booking-Service.jpg",
    icon: "fas fa-mobile-alt",
    category: "QUICK & EASY BOOKING",
    description:
      "Book your preferred Pune Mumbai cab conveniently through our website, phone or WhatsApp. Share your pickup location, drop destination, journey date, passenger count and preferred vehicle to receive available cab options, airport transfer fares and personalized booking assistance.",
  },
  {
    id: 6,
    title: "Pune Mumbai Outstation Cab Service",
    image: "/images/Sevices/Outstation-Cab-Service.jpg",
    icon: "fas fa-route",
    category: "ONE WAY & ROUND TRIPS",
    description:
      "Explore flexible outstation cab booking options from Pune and Mumbai for family holidays, weekend getaways, business trips and long-distance journeys. Choose from sedans, Ertiga, Toyota Rumion, Kia Carens, Innova Crysta, Urbania and other suitable vehicles according to your travel requirements.",
  },
];

export default function Services() {
  const whatsappMessage = encodeURIComponent(
    "Hello Pune Mumbai Cab Services Team,\n\n" +
      "I would like to enquire about your cab services.\n\n" +
      "Please share the available vehicles, Pune Mumbai cab fares, " +
      "airport transfer rates and booking details.\n\n" +
      "Pickup Location:\n" +
      "Drop Location:\n" +
      "Journey Date:\n" +
      "Pickup Time:\n" +
      "Number of Passengers:\n" +
      "Preferred Vehicle:\n\n" +
      "Thank you!"
  );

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
            <h3>Services</h3>
          </div>
        </div>
      </section>

      <section className="ysc-services-section">
        <div className="container">

          <div className="ysc-services-heading">

            <span className="ysc-services-eyebrow">
              <i className="fas fa-car-side" />
              CONNECTING PUNE & MUMBAI
            </span>

            <h2>
              Our Premium <span>Cab Services</span>
            </h2>

            <div className="ysc-services-heading-line">
              <span />
              <span />
              <span />
            </div>

            <p>
              Pune Mumbai Cab Services offers convenient
              and comfortable transportation solutions
              for Pune to Mumbai cabs, Mumbai to Pune
              daily taxis, Mumbai Airport pickup and drop,
              Navi Mumbai Airport transfers, corporate
              transportation and online cab booking.
              Discover flexible one-way and round-trip
              travel options with our diverse vehicle fleet
              for personal, family and business journeys.
            </p>

          </div>

          <div className="row g-4">

            {servicesData.map((service, index) => (

              <div
                className="col-12 col-md-6 col-lg-4"
                key={service.id}
                data-aos="fade-up"
                data-aos-delay={(index % 3) * 100}
              >

                <article
                  className={`ysc-service-card ysc-service-theme-${
                    (index % 3) + 1
                  }`}
                >

                  <div className="ysc-service-image">

                    <img
                      src={service.image}
                      alt={`${service.title} - Pune Mumbai Cab Services`}
                      loading="lazy"
                      width="750"
                      height="450"
                    />

                    <span className="ysc-service-number">
                      {String(service.id).padStart(2, "0")}
                    </span>

                    <div className="ysc-service-image-overlay" />

                    <span className="ysc-service-category">
                      {service.category}
                    </span>

                  </div>

                  <div className="ysc-service-content">

                    <div className="ysc-service-icon">
                      <i
                        className={service.icon}
                        aria-hidden="true"
                      />
                    </div>

                    <h3>{service.title}</h3>

                    <div className="ysc-service-divider">
                      <span />
                      <span />
                    </div>

                    <p>{service.description}</p>

                    <div className="ysc-service-brand">

                      <i className="fas fa-check-circle" />

                      <span>Pune Mumbai Cab Services</span>

                    </div>

                  </div>

                </article>

              </div>

            ))}

          </div>

          <div className="ysc-services-bottom">

            <div className="ysc-services-bottom-icon">
              <i className="fas fa-headset" />
            </div>

            <div className="ysc-services-bottom-content">

              <span>
                YOUR PUNE MUMBAI TRAVEL PARTNER
              </span>

              <h3>
                Planning Your Next Pune Mumbai Journey?
              </h3>

              <p>
                Connect with Pune Mumbai Cab Services for
                daily intercity cabs, Mumbai Airport transfers,
                Navi Mumbai Airport pickup and drop, one-way
                cab fares, round-trip bookings, vehicle
                availability and customized travel quotations.
                Our booking team is here to assist you with
                your upcoming journey.
              </p>

            </div>

            <div className="ysc-services-bottom-actions">

              <a
                href="tel:+919850922035"
                className="ysc-services-call"
              >
                <i className="fas fa-phone-alt" />
                +91 9850922035
              </a>

              <a
                href={`https://wa.me/919850922035?text=${whatsappMessage}`}
                className="ysc-services-whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fab fa-whatsapp" />
                WhatsApp Enquiry
              </a>

            </div>

          </div>

        </div>
      </section>
    </>
  );
}
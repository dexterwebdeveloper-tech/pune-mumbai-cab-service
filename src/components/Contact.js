import React from "react";
import "./Contact.css";

const contact = {
  name: "Pune Mumbai Cab Service",
  phone: "+91 9850922035",
  phoneLink: "tel:+919850922035",
  whatsapp: "919850922035",
  email: "booking@punemumbaicabservices.com",
  website: "https://www.punemumbaicabservices.com/",
  websiteName: "www.punemumbaicabservices.com",
  address:
    "Office No. 2, Ingale Nagar, Shree Ganesh Heights, Behind Daulat Petrol Pump, Bhugaon, Pune, Maharashtra - 412115."
};

const mapQuery = encodeURIComponent(
  `${contact.name}, ${contact.address}`
);

const mapUrl =
  `https://maps.google.com/maps?q=${mapQuery}&z=16&output=embed`;

const directionUrl =
  `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

const mapSearchUrl =
  `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

const whatsappMessage = encodeURIComponent(
  "Hello Pune Mumbai Cab Service Team,\n\nI would like to enquire about your Pune Mumbai cab booking, airport transfer and car rental services. Please share vehicle availability, fare details and booking information.\n\nThank you!"
);

const whatsappUrl =
  `https://wa.me/${contact.whatsapp}?text=${whatsappMessage}`;

const emailUrl =
  `mailto:${contact.email}?subject=${encodeURIComponent(
    "Cab Booking Enquiry - Pune Mumbai Cab Service"
  )}`;

const services = [
  {
    icon: "fas fa-route",
    title: "Pune Mumbai Cabs",
    desc: "Daily Intercity Cab Services"
  },
  {
    icon: "fas fa-plane-departure",
    title: "Airport Transfers",
    desc: "Pune, Mumbai & Navi Mumbai"
  },
  {
    icon: "fas fa-car-side",
    title: "One Way Cab Service",
    desc: "Convenient Doorstep Transfers"
  },
  {
    icon: "fas fa-exchange-alt",
    title: "Round Trip Cabs",
    desc: "Flexible Return Journeys"
  },
  {
    icon: "fas fa-briefcase",
    title: "Corporate Transportation",
    desc: "Business & Employee Travel"
  },
  {
    icon: "fas fa-map-marked-alt",
    title: "Outstation Cab Rental",
    desc: "Maharashtra & Beyond"
  }
];

const Contact = () => {
  return (
    <main className="pmcc-page">

     <section className="page-header">
      <div
        className="page-header__bg"
        style={{
          backgroundImage: "url(/images/page-header-bg.jpeg)",
        }}
      ></div>
      <div className="container">
        <div className="page-header__inner">
          <h3>Contact Us</h3>
        </div>
      </div>
    </section>

      <section className="pmcc-contact-section">

        <div className="pmcc-container">

          <div className="pmcc-section-heading">

            <span>

              <i className="fas fa-comments" />

              LET'S CONNECT WITH YOU

            </span>

            <h2>
              Get in Touch With
              <strong> Pune Mumbai Cab Service</strong>
            </h2>

            <div className="pmcc-heading-line" />

            <p>
              Have a question about your upcoming journey?
              Contact our booking team for personalized cab
              quotations, vehicle availability, airport pickup
              and drop arrangements, corporate travel and
              intercity transportation requirements.
            </p>

          </div>

          <div className="pmcc-contact-grid">

            <article className="pmcc-card pmcc-phone-card">

              <span className="pmcc-card-number">
                01
              </span>

              <div className="pmcc-card-icon">

                <i className="fas fa-phone-alt" />

              </div>

              <span className="pmcc-card-label">
                DIRECT BOOKING ASSISTANCE
              </span>

              <h3>Call Our Team</h3>

              <p className="pmcc-card-desc">
                Speak directly with our booking team to
                discuss your Pune Mumbai cab requirements,
                travel schedules and rental quotations.
              </p>

              <div className="pmcc-card-details">

                <span>CONTACT NUMBER</span>

                <a href={contact.phoneLink}>
                  {contact.phone}
                </a>

              </div>

              <div className="pmcc-card-actions">

                <a
                  href={contact.phoneLink}
                  className="pmcc-primary-btn"
                >

                  <i className="fas fa-phone-alt" />

                  <span>Call Now</span>

                  <i className="fas fa-arrow-right" />

                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pmcc-secondary-btn pmcc-whatsapp-btn"
                >

                  <i className="fab fa-whatsapp" />

                  <span>WhatsApp Enquiry</span>

                  <i className="fas fa-arrow-right" />

                </a>

              </div>

            </article>

            <article className="pmcc-card pmcc-email-card">

              <span className="pmcc-card-number">
                02
              </span>

              <div className="pmcc-card-icon">

                <i className="fas fa-envelope" />

              </div>

              <span className="pmcc-card-label">
                DIGITAL COMMUNICATION
              </span>

              <h3>Write to Us</h3>

              <p className="pmcc-card-desc">
                Share your detailed travel plans, business
                transportation requirements, corporate
                enquiries and advance cab booking requests.
              </p>

              <div className="pmcc-card-details">

                <span>EMAIL ADDRESS</span>

                <a href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>

              </div>

              <div className="pmcc-card-actions">

                <a
                  href={emailUrl}
                  className="pmcc-primary-btn"
                >

                  <i className="fas fa-envelope" />

                  <span>Send Email</span>

                  <i className="fas fa-arrow-right" />

                </a>

                <a
                  href={contact.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pmcc-secondary-btn"
                >

                  <i className="fas fa-globe" />

                  <span>Visit Website</span>

                  <i className="fas fa-arrow-right" />

                </a>

              </div>

            </article>

            <article className="pmcc-card pmcc-address-card">

              <span className="pmcc-card-number">
                03
              </span>

              <div className="pmcc-card-icon">

                <i className="fas fa-map-marker-alt" />

              </div>

              <span className="pmcc-card-label">
                OUR BHUGAON OFFICE
              </span>

              <h3>Visit Our Office</h3>

              <p className="pmcc-card-desc">
                Connect with Pune Mumbai Cab Service at
                our Bhugaon office for transportation
                enquiries and personalized travel assistance.
              </p>

              <div className="pmcc-card-details">

                <span>OFFICE ADDRESS</span>

                <address>

                  <strong>{contact.name}</strong>

                  Office No. 2, Ingale Nagar,
                  <br />
                  Shree Ganesh Heights,
                  <br />
                  Behind Daulat Petrol Pump,
                  <br />
                  Bhugaon, Pune, Maharashtra - 412115.

                </address>

              </div>

              <div className="pmcc-card-actions">

                <a
                  href={directionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pmcc-primary-btn"
                >

                  <i className="fas fa-directions" />

                  <span>Get Directions</span>

                  <i className="fas fa-arrow-right" />

                </a>

                <a
                  href={mapSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pmcc-secondary-btn"
                >

                  <i className="fas fa-map-marked-alt" />

                  <span>View on Google Maps</span>

                  <i className="fas fa-arrow-right" />

                </a>

              </div>

            </article>

          </div>

          <div className="pmcc-map-section">

            <div className="pmcc-map-header">

              <div className="pmcc-map-heading">

                <div className="pmcc-map-icon">

                  <i className="fas fa-map-marked-alt" />

                </div>

                <div>

                  <span>FIND OUR OFFICE LOCATION</span>

                  <h2>Locate Pune Mumbai Cab Service</h2>

                  <p>
                    Bhugaon, Pune, Maharashtra - 412115
                  </p>

                </div>

              </div>

              <a
                href={directionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pmcc-map-btn"
              >

                <i className="fas fa-location-arrow" />

                Get Directions

              </a>

            </div>

            <div className="pmcc-map-frame">

              <iframe
                title="Pune Mumbai Cab Service Office in Bhugaon Pune"
                src={mapUrl}
                width="100%"
                height="450"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

            </div>

            <div className="pmcc-map-bottom">

              <div className="pmcc-map-address">

                <div className="pmcc-map-address-icon">

                  <i className="fas fa-map-marker-alt" />

                </div>

                <div>

                  <strong>{contact.name}</strong>

                  <p>{contact.address}</p>

                </div>

              </div>

              <a href={contact.phoneLink}>

                <i className="fas fa-phone-alt" />

                {contact.phone}

              </a>

            </div>

          </div>

          <div className="pmcc-services-section">

            <div className="pmcc-services-heading">

              <span>EXPLORE OUR TRANSPORTATION SERVICES</span>

              <h2>
                Connecting Pune, Mumbai & Beyond
              </h2>

              <p>
                Enquire about transportation options for
                your personal, professional and airport
                travel requirements.
              </p>

            </div>

            <div className="pmcc-services-grid">

              {services.map((service, index) => (

                <article
                  className="pmcc-service-item"
                  key={service.title}
                >

                  <span className="pmcc-service-number">

                    {String(index + 1).padStart(2, "0")}

                  </span>

                  <div className="pmcc-service-icon">

                    <i
                      className={service.icon}
                      aria-hidden="true"
                    />

                  </div>

                  <div className="pmcc-service-content">

                    <h3>{service.title}</h3>

                    <p>{service.desc}</p>

                  </div>

                </article>

              ))}

            </div>

          </div>

        </div>

      </section>

      <section className="pmcc-footer">

        <div className="pmcc-container">

          <div className="pmcc-footer-inner">

            <div className="pmcc-footer-icon">

              <i className="fas fa-car-side" />

            </div>

            <div className="pmcc-footer-content">

              <span>YOUR JOURNEY. OUR TRAVEL ASSISTANCE.</span>

              <h2>
                Ready to Plan Your Next Ride?
              </h2>

              <p>
                Contact Pune Mumbai Cab Service for
                personalized travel quotations, Pune Mumbai
                cab bookings, airport transfers, corporate
                transportation and outstation car rentals.
              </p>

            </div>

            <div className="pmcc-footer-actions">

              <a
                href={contact.phoneLink}
                className="pmcc-footer-call"
              >

                <i className="fas fa-phone-alt" />

                Call Now

              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pmcc-footer-whatsapp"
              >

                <i className="fab fa-whatsapp" />

                Book Your Cab

              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
};

export default Contact;
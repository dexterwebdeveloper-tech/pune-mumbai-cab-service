import React from "react";
import "./TermsConditions.css";

const terms = [
  {
    title: "Acceptance of Terms & Conditions",
    content:
      "By booking or using transportation services from Pune Mumbai Cab Service, customers agree to the applicable booking terms and travel guidelines. These conditions apply to Pune to Mumbai cab services, Mumbai to Pune taxi bookings, airport transfers, one-way cab rentals, round trips, local transportation, corporate travel, and other travel arrangements, subject to applicable law."
  },
  {
    title: "Cab Reservation and Booking Confirmation",
    content:
      "Customers must provide accurate passenger details, contact number, pickup address, destination, travel date, pickup time, and preferred vehicle category. Submitting an online enquiry does not automatically confirm a reservation. Bookings are confirmed only after acceptance by Pune Mumbai Cab Service and completion of the applicable booking requirements."
  },
  {
    title: "Vehicle Availability and Allocation",
    content:
      "Vehicle allocation depends on availability, passenger seating capacity, luggage requirements, travel schedules, and operational conditions. Pune Mumbai Cab Service may arrange an equivalent vehicle category if the requested vehicle is unavailable. Significant changes to the confirmed vehicle category or rental charges will be communicated before proceeding."
  },
  {
    title: "Cab Rental Charges and Fare Details",
    content:
      "Cab rental charges are calculated according to the selected vehicle, pickup location, destination, journey distance, travel duration, and booking requirements. Toll charges, parking fees, driver allowances, airport entry charges, additional kilometres, night charges, and waiting charges may apply separately unless included in the confirmed quotation."
  },
  {
    title: "Advance Payment and Balance Payment",
    content:
      "An advance payment may be required to confirm certain cab reservations with Pune Mumbai Cab Service. The applicable advance amount, remaining balance, accepted payment methods, and payment deadlines will be communicated during booking. Customers should make payments through official payment instructions and retain their transaction confirmation."
  },
  {
    title: "Booking Cancellation and Rescheduling",
    content:
      "Customers wishing to cancel or reschedule their Pune Mumbai cab reservation should inform the booking team as early as possible. Cancellation charges and rescheduling conditions depend on the agreed booking policy, travel date, vehicle category, and reservation type. Changes to pickup locations, destinations, travel dates, or vehicle requirements may require a revised quotation."
  },
  {
    title: "Refund Policy and Payment Adjustments",
    content:
      "Refunds, wherever applicable, will be processed according to the agreed booking conditions and applicable law. Pune Mumbai Cab Service will communicate the eligible refund amount, applicable cancellation deductions, and processing arrangements. Refund processing times may vary depending on the payment method and financial service provider."
  },
  {
    title: "Pickup Schedule and Waiting Charges",
    content:
      "Passengers are requested to be available at the confirmed pickup location at the scheduled time. Any expected delay should be communicated to the booking team or assigned driver. Additional waiting charges may apply after the agreed complimentary waiting period, wherever applicable."
  },
  {
    title: "Pune and Mumbai Airport Transfers",
    content:
      "Customers booking Pune Airport, Mumbai International Airport, Mumbai Domestic Airport, or Navi Mumbai Airport cab services should provide accurate flight details, terminal information, passenger count, and pickup schedules. Flight delays, terminal changes, airport parking fees, and extended waiting periods may affect the confirmed travel arrangements and applicable charges."
  },
  {
    title: "Pune Mumbai Round-Trip Cab Guidelines",
    content:
      "Round-trip cab bookings between Pune and Mumbai may include minimum kilometre requirements, driver allowances, toll charges, parking expenses, and additional travel charges. Customers should confirm the package inclusions, return schedule, route details, and applicable kilometre limits before beginning their journey."
  },
  {
    title: "Pune Mumbai One-Way Cab Conditions",
    content:
      "One-way cab fares between Pune and Mumbai are calculated according to the confirmed pickup location, destination, vehicle category, and travel schedule. Additional stops, route modifications, waiting time, or destination changes may result in revised charges. Customers should confirm any changes with Pune Mumbai Cab Service before proceeding."
  },
  {
    title: "Passenger Responsibilities and Vehicle Care",
    content:
      "Passengers are expected to maintain vehicle cleanliness, respect the assigned driver, and follow applicable safety guidelines throughout their journey. Unlawful activities, carrying prohibited materials, intentional vehicle damage, and smoking where prohibited are not permitted. Customers may be responsible for damage resulting from misuse or negligence, subject to applicable law."
  },
  {
    title: "Luggage and Passenger Seating Capacity",
    content:
      "Passenger numbers and luggage must remain within the legally permitted capacity of the selected vehicle. Customers booking sedan cabs, Ertiga, Kia Carens, Innova Crysta, or other vehicle categories should communicate their luggage requirements before confirming the reservation. Passengers should check their personal belongings before leaving the vehicle and promptly report lost items."
  },
  {
    title: "Route Changes and Unexpected Travel Delays",
    content:
      "Additional pickup points, intermediate stops, route deviations, or extended travel duration may result in additional charges. Travel times between Pune and Mumbai may vary due to expressway traffic, weather conditions, road closures, vehicle breakdowns, or government restrictions. Pune Mumbai Cab Service will make reasonable efforts to communicate significant disruptions and assist customers with practical alternatives."
  },
  {
    title: "Passenger Safety and Driver Guidelines",
    content:
      "Passenger safety is an important priority at Pune Mumbai Cab Service. Drivers and passengers must follow applicable traffic regulations and road-safety requirements. Passengers must not request overspeeding, overloading, or unsafe driving practices. Drivers may refuse instructions that violate passenger safety requirements or applicable law."
  },
  {
    title: "Corporate Travel and Daily Cab Bookings",
    content:
      "Corporate transportation, business travel, employee pickup and drop services, and regular Pune Mumbai cab bookings may be arranged according to mutually agreed schedules and commercial conditions. Vehicle allocation, payment cycles, additional usage, cancellations, and travel requirements will be governed by the confirmed service arrangement."
  },
  {
    title: "Customer Support and Service Complaints",
    content:
      "Customers may contact Pune Mumbai Cab Service for booking assistance, fare enquiries, payment concerns, travel feedback, or service complaints. Customers should provide relevant booking details and supporting information to help the team review and address their concerns within a reasonable period."
  },
  {
    title: "Terms and Conditions Updates",
    content:
      "Pune Mumbai Cab Service may update these Terms & Conditions to reflect operational changes, service improvements, or legal requirements. Confirmed reservations remain subject to the agreed booking conditions and applicable law. Nothing in these terms excludes or restricts customer rights protected by applicable law."
  }
];

const contact = {
  name: "Pune Mumbai Cab Service",
  phone: "+91 9850922035",
  phoneUrl: "tel:+919850922035",
  whatsapp: "919850922035",
  whatsappNumber: "+91 9850922035",
  email: "",
  website: "",
  websiteName: "",
  address:
    "Sr. No. 24, Office No. 103, Kalptaru Apartment, Dhankawadi, Pune, Maharashtra, India.",
  mapUrl: ""
};

export default function TermsConditions() {
  const whatsappMessage = encodeURIComponent(
    "Hello Pune Mumbai Cab Service Team, I have a question regarding your cab booking Terms & Conditions. Please assist me. Thank you!"
  );

  const whatsappLink = contact.whatsapp
    ? `https://wa.me/${contact.whatsapp}?text=${whatsappMessage}`
    : "";

  return (
    <div className="pct-page">
      <section className="pct-hero">
        <div className="pct-container pct-hero-grid">
          <div className="pct-hero-content">
            <span className="pct-eyebrow">
              <i className="fas fa-shield-alt" aria-hidden="true"></i>
              Pune Mumbai Cab Service / Travel Policies
            </span>

            <h1>
              Terms <span>& Conditions</span>
            </h1>

            <p>
              Understand our cab booking guidelines, airport transfer
              arrangements, payment conditions, cancellation policies,
              and passenger responsibilities before beginning your
              journey with Pune Mumbai Cab Service.
            </p>

            <div className="pct-hero-tags">
              <span>
                <i className="fas fa-check-circle" aria-hidden="true"></i>
                Transparent Booking
              </span>

              <span>
                <i className="fas fa-route" aria-hidden="true"></i>
                Travel Guidelines
              </span>

              <span>
                <i className="fas fa-headset" aria-hidden="true"></i>
                Customer Assistance
              </span>
            </div>
          </div>

          <div className="pct-hero-brand">
            <div className="pct-logo-box">
              <img
                src="/images/logo.jpg"
                alt="Pune Mumbai Cab Service Logo"
                width="250"
                height="150"
              />
            </div>

            <div className="pct-brand-divider" />

            <strong>
              Two Cities. One Comfortable Journey.
            </strong>

            <p>
              Important travel information for Pune Mumbai cab
              bookings, one-way taxi services, airport transfers,
              round trips, corporate transportation, and private
              car rentals.
            </p>
          </div>
        </div>
      </section>

      <main className="pct-main">
        <div className="pct-container">
          <div className="pct-intro">
            <div className="pct-intro-symbol" aria-hidden="true">
              <i className="fas fa-shield-alt"></i>
            </div>

            <div className="pct-intro-content">
              <span>BEFORE YOU BOOK</span>

              <h2>Welcome to Pune Mumbai Cab Service</h2>

              <p>
                Pune Mumbai Cab Service aims to provide comfortable,
                convenient, and dependable transportation between
                Pune, Mumbai, Thane, and Navi Mumbai. Our services
                include one-way cab bookings, round-trip taxi rentals,
                Pune Airport transfers, Mumbai Airport pickups and
                drops, Navi Mumbai Airport transportation, corporate
                travel, and private intercity cab services. Please
                review our Terms & Conditions before confirming your
                reservation to understand applicable fares, package
                inclusions, payment requirements, cancellation
                conditions, and passenger responsibilities.
              </p>
            </div>
          </div>

          <div className="pct-layout">
            <div className="pct-content">
              <div className="pct-section-heading">
                <span>
                  <i
                    className="fas fa-file-contract"
                    aria-hidden="true"
                  ></i>
                  OUR BOOKING & TRAVEL POLICIES
                </span>

                <h2>Cab Booking Terms & Travel Guidelines</h2>

                <p>
                  Review the following conditions to understand
                  our reservation process, airport transfer policies,
                  payment requirements, intercity travel guidelines,
                  and passenger responsibilities while travelling
                  with Pune Mumbai Cab Service.
                </p>
              </div>

              <div className="pct-terms-list">
                {terms.map((term, index) => (
                  <article
                    className="pct-term-card"
                    id={`pune-mumbai-cab-term-${index + 1}`}
                    key={term.title}
                  >
                    <div className="pct-term-top">
                      <span
                        className="pct-term-icon"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="pct-term-label">
                        SERVICE GUIDELINE
                      </span>
                    </div>

                    <h3>{term.title}</h3>

                    <p>{term.content}</p>
                  </article>
                ))}
              </div>

              <div className="pct-notice">
                <span
                  className="pct-notice-icon"
                  aria-hidden="true"
                >
                  <i className="fas fa-exclamation-triangle"></i>
                </span>

                <div>
                  <h3>Important Cab Booking Information</h3>

                  <p>
                    Before confirming your reservation with Pune
                    Mumbai Cab Service, please verify the final
                    rental fare, included kilometres, expressway
                    toll charges, airport parking fees, driver
                    allowances, waiting charges, cancellation
                    conditions, and other applicable travel
                    expenses. Nothing in these terms excludes
                    customer rights protected by applicable law.
                  </p>
                </div>
              </div>
            </div>

            <aside className="pct-sidebar">
              <div className="pct-navigation">
                <div className="pct-navigation-heading">
                  <span className="pct-sidebar-eyebrow">
                    QUICK ACCESS
                  </span>

                  <h3>
                    <i
                      className="fas fa-list-ul"
                      aria-hidden="true"
                    ></i>
                    Explore Our Policies
                  </h3>
                </div>

                <nav aria-label="Terms and Conditions sections">
                  {terms.map((term, index) => (
                    <a
                      href={`#pune-mumbai-cab-term-${index + 1}`}
                      key={term.title}
                    >
                      <span
                        className="pct-nav-dot"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="pct-nav-text">
                        {term.title}
                      </span>

                      <i
                        className="fas fa-chevron-right pct-nav-arrow"
                        aria-hidden="true"
                      ></i>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pct-contact-card">
                <div className="pct-support-icon">
                  <i
                    className="fas fa-headset"
                    aria-hidden="true"
                  ></i>
                </div>

                <span className="pct-sidebar-eyebrow">
                  PUNE MUMBAI CAB SERVICE SUPPORT
                </span>

                <h3>Need Help With Your Cab Booking?</h3>

                <p>
                  Connect with our booking team for Pune Mumbai
                  cab reservations, one-way taxi bookings, airport
                  transfers, fare enquiries, corporate travel,
                  round-trip cab rentals, and booking-related
                  assistance.
                </p>

                {contact.phone && contact.phoneUrl && (
                  <div className="pct-contact-item">
                    <div className="pct-contact-icon">
                      <i
                        className="fas fa-phone-alt"
                        aria-hidden="true"
                      ></i>
                    </div>

                    <div className="pct-contact-details">
                      <span>CALL US</span>

                      <a href={contact.phoneUrl}>
                        {contact.phone}
                      </a>
                    </div>
                  </div>
                )}

                {whatsappLink && (
                  <div className="pct-contact-item">
                    <div className="pct-contact-icon">
                      <i
                        className="fab fa-whatsapp"
                        aria-hidden="true"
                      ></i>
                    </div>

                    <div className="pct-contact-details">
                      <span>WHATSAPP NUMBER</span>

                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {contact.whatsappNumber}
                      </a>
                    </div>
                  </div>
                )}

                {contact.email && (
                  <div className="pct-contact-item">
                    <div className="pct-contact-icon">
                      <i
                        className="fas fa-envelope"
                        aria-hidden="true"
                      ></i>
                    </div>

                    <div className="pct-contact-details">
                      <span>EMAIL US</span>

                      <a href={`mailto:${contact.email}`}>
                        {contact.email}
                      </a>
                    </div>
                  </div>
                )}

                {contact.website && (
                  <div className="pct-contact-item">
                    <div className="pct-contact-icon">
                      <i
                        className="fas fa-globe"
                        aria-hidden="true"
                      ></i>
                    </div>

                    <div className="pct-contact-details">
                      <span>OUR WEBSITE</span>

                      <a
                        href={contact.website}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {contact.websiteName}
                      </a>
                    </div>
                  </div>
                )}

                {contact.address && (
                  <div className="pct-contact-item">
                    <div className="pct-contact-icon">
                      <i
                        className="fas fa-map-marker-alt"
                        aria-hidden="true"
                      ></i>
                    </div>

                    <div className="pct-contact-details">
                      <span>OFFICE ADDRESS</span>

                      <address>
                        <strong>{contact.name}</strong>
                        <br />
                        {contact.address}
                      </address>

                      {contact.mapUrl && (
                        <a
                          href={contact.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i
                            className="fas fa-map-marked-alt"
                            aria-hidden="true"
                          ></i>
                          {" "}View Google Map
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {whatsappLink && (
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pct-contact-btn"
                  >
                    <i
                      className="fab fa-whatsapp"
                      aria-hidden="true"
                    ></i>

                    WhatsApp Enquiry

                    <i
                      className="fas fa-arrow-right"
                      aria-hidden="true"
                    ></i>
                  </a>
                )}
              </div>
            </aside>
          </div>
        </div>
      </main>

      <section className="pct-footer">
        <div className="pct-container pct-footer-inner">
          <div className="pct-footer-content">
            <span>
              <i className="fas fa-car" aria-hidden="true"></i>
              PUNE MUMBAI CAB SERVICE
            </span>

            <h2>
              Your Journey Between Pune & Mumbai Begins Here
            </h2>

            <p>
              Experience comfortable intercity rides, transparent
              booking policies, convenient airport transfers,
              flexible one-way taxi services, and dependable
              customer assistance for your Pune Mumbai travel
              requirements.
            </p>
          </div>

          {contact.phone && contact.phoneUrl && (
            <a
              href={contact.phoneUrl}
              className="pct-footer-btn"
            >
              <i
                className="fas fa-phone-alt"
                aria-hidden="true"
              ></i>

              Call {contact.phone}

              <i
                className="fas fa-arrow-right"
                aria-hidden="true"
              ></i>
            </a>
          )}
        </div>
      </section>
    </div>
  );
}
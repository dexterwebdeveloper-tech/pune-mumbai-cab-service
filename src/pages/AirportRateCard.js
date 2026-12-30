import React from "react";
import "./AirportRateCard.css";

const airportRates = [
  {
    id: 1,
    name: "Swift Dzire",
    category: "Economy Sedan",
    image: "/images/fleet/Swift-Dzire.jpg",
    capacity: "4 Passengers",
    description:
      "Affordable airport transfers for individual travellers, couples and small families.",
    routes: [
      { from: "Pune", to: "Mumbai Airport", price: 2700 },
      { from: "Pune", to: "Navi Mumbai Airport", price: 2500 },
      { from: "Mumbai Airport", to: "Pune", price: 2700 },
      { from: "Navi Mumbai Airport", to: "Pune", price: 2500 },
    ],
  },
  {
    id: 2,
    name: "Maruti Ertiga",
    category: "Comfort MPV",
    image: "/images/fleet/Maruti-Ertiga.jpg",
    capacity: "6 Passengers",
    description:
      "Spacious and comfortable airport transportation for families and small groups.",
    routes: [
      { from: "Pune", to: "Mumbai Airport", price: 3500 },
      { from: "Pune", to: "Navi Mumbai Airport", price: 3300 },
      { from: "Mumbai Airport", to: "Pune", price: 3500 },
      { from: "Navi Mumbai Airport", to: "Pune", price: 3300 },
    ],
  },
  {
    id: 3,
    name: "Innova Crysta",
    category: "Premium MUV",
    image: "/images/fleet/Innova-Crysta.jpg",
    capacity: "6 / 7 Passengers",
    description:
      "Premium airport transfers with spacious interiors for executive and family journeys.",
    routes: [
      { from: "Pune", to: "Mumbai Airport", price: 6000 },
      { from: "Pune", to: "Navi Mumbai Airport", price: 5500 },
      { from: "Mumbai Airport", to: "Pune", price: 6000 },
      { from: "Navi Mumbai Airport", to: "Pune", price: 5500 },
    ],
  },
  {
    id: 4,
    name: "Kia Carens",
    category: "Premium MPV",
    image: "/images/fleet/Kia-Carens.jpg",
    capacity: "6 Passengers",
    description:
      "Modern and comfortable airport cab service for business travellers and family trips.",
    routes: [
      { from: "Pune", to: "Mumbai Airport", price: 4000 },
      { from: "Pune", to: "Navi Mumbai Airport", price: 3800 },
      { from: "Mumbai Airport", to: "Pune", price: 4000 },
      { from: "Navi Mumbai Airport", to: "Pune", price: 3800 },
    ],
  },
];

const AirportRateCard = () => {
  const whatsappNumber = "919850922035";

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN").format(price);
  };

  const getBookingLink = (vehicle, route) => {
    const message = [
      "*AIRPORT CAB BOOKING ENQUIRY*",
      "*PUNE MUMBAI CAB SERVICES*",
      "━━━━━━━━━━━━━━━━━━━━",
      "",
      "Hello Pune Mumbai Cab Services Team,",
      "",
      "I would like to book an airport cab.",
      "",
      `*Vehicle:* ${vehicle.name}`,
      `*Pickup:* ${route.from}`,
      `*Destination:* ${route.to}`,
      `*Trip Type:* One Way`,
      `*Listed Fare:* ₹${formatPrice(route.price)}`,
      "",
      "*Passenger Details*",
      "Customer Name:",
      "Mobile Number:",
      "Journey Date:",
      "Pickup Time:",
      "Pickup Address:",
      "Number of Passengers:",
      "Flight Number (If Applicable):",
      "",
      "Please confirm vehicle availability and final booking charges.",
      "",
      "Thank you!",
      "━━━━━━━━━━━━━━━━━━━━",
      "www.punemumbaicabservices.com",
      "+91 9850922035",
    ].join("\n");

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
  };

  return (
    <section className="pmarc-section">
      <div className="pmarc-container">
        <div className="pmarc-heading">
          <div className="pmarc-heading-label">
            <i className="fas fa-plane-departure" />
            AIRPORT TRANSFER RATE CARD
          </div>

          <h2>
            Pune Mumbai Airport <span>Cab Rates</span>
          </h2>

          <p>
            Explore our route-wise airport cab fares for Pune,
            Mumbai Airport and Navi Mumbai Airport. Choose your
            preferred vehicle and book your one-way airport
            transfer directly with Pune Mumbai Cab Services.
          </p>

          <div className="pmarc-heading-line">
            <span />
            <i className="fas fa-car-side" />
            <span />
          </div>
        </div>

        <div className="pmarc-highlights">
          <div>
            <i className="fas fa-route" />
            <span>One Way Airport Transfers</span>
          </div>

          <div>
            <i className="fas fa-car-side" />
            <span>4 Vehicle Options</span>
          </div>

          <div>
            <i className="fas fa-plane" />
            <span>Mumbai & Navi Mumbai Airport</span>
          </div>

          <div>
            <i className="fas fa-headset" />
            <span>Direct Booking Assistance</span>
          </div>
        </div>

        <div className="pmarc-grid">
          {airportRates.map((vehicle) => (
            <article className="pmarc-card" key={vehicle.id}>
              <div className="pmarc-card-header">
                <div>
                  <span className="pmarc-category">
                    {vehicle.category}
                  </span>

                  <h3>{vehicle.name}</h3>
                </div>

                <div className="pmarc-number">
                  {String(vehicle.id).padStart(2, "0")}
                </div>
              </div>

              <div className="pmarc-vehicle">
                <div className="pmarc-vehicle-image">
                  <img
                    src={vehicle.image}
                    alt={`${vehicle.name} Pune Mumbai Airport Cab`}
                    loading="lazy"
                  />
                </div>

                <div className="pmarc-vehicle-details">
                  <span className="pmarc-starting-label">
                    AIRPORT FARES FROM
                  </span>

                  <div className="pmarc-starting-price">
                    ₹
                    {formatPrice(
                      Math.min(
                        ...vehicle.routes.map((route) => route.price)
                      )
                    )}
                  </div>

                  <div className="pmarc-capacity">
                    <i className="fas fa-users" />
                    {vehicle.capacity}
                  </div>

                  <div className="pmarc-capacity">
                    <i className="fas fa-snowflake" />
                    AC Cab
                  </div>
                </div>
              </div>

              <div className="pmarc-description">
                {vehicle.description}
              </div>

              <div className="pmarc-rates">
                <div className="pmarc-table-heading">
                  <span>
                    <i className="fas fa-route" />
                    Airport Route
                  </span>

                  <span>One Way Fare</span>
                </div>

                {vehicle.routes.map((route, index) => (
                  <div className="pmarc-route" key={index}>
                    <div className="pmarc-route-icon">
                      <i className="fas fa-map-marker-alt" />
                      <span />
                      <i className="fas fa-map-marker-alt" />
                    </div>

                    <div className="pmarc-route-details">
                      <strong>{route.from}</strong>

                      <small>TO</small>

                      <strong>{route.to}</strong>
                    </div>

                    <div className="pmarc-fare-details">
                      <strong>
                        ₹{formatPrice(route.price)}
                      </strong>

                      <a
                        href={getBookingLink(vehicle, route)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pmarc-route-book"
                        aria-label={`Book ${vehicle.name} from ${route.from} to ${route.to}`}
                      >
                        <i className="fab fa-whatsapp" />
                        Book
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pmarc-card-footer">
                <div>
                  <i className="fas fa-phone-alt" />
                  Booking Assistance
                </div>

                <a href="tel:+919850922035">
                  +91 9850922035
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="pmarc-note">
          <div className="pmarc-note-icon">
            <i className="fas fa-info-circle" />
          </div>

          <div>
            <h4>Important Booking Information</h4>

            <p>
              The above rates are listed for one-way airport
              transfers. Please confirm vehicle availability,
              toll charges, parking charges, waiting charges,
              additional stops and final payable fare with our
              booking team before confirming your journey.
            </p>
          </div>
        </div>

        <div className="pmarc-contact">
          <div className="pmarc-contact-icon">
            <i className="fas fa-headset" />
          </div>

          <div className="pmarc-contact-content">
            <span>PLAN YOUR AIRPORT JOURNEY</span>

            <h3>Need a Customized Airport Cab Quotation?</h3>

            <p>
              Contact Pune Mumbai Cab Services for your airport
              pickup, drop and personalized travel requirements.
            </p>
          </div>

          <div className="pmarc-contact-actions">
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                "Hello Pune Mumbai Cab Services, please share an airport cab quotation for my upcoming journey."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="pmarc-whatsapp"
            >
              <i className="fab fa-whatsapp" />
              WhatsApp Now
            </a>

            <a
              href="tel:+919850922035"
              className="pmarc-call"
            >
              <i className="fas fa-phone-alt" />
              +91 9850922035
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AirportRateCard;
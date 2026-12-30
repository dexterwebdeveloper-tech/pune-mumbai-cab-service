import React from "react";
import "./CabRatesTable.css";

const WHATSAPP_NUMBER = "919850922035";

const ratesData = [
  {
    vehicle: "Swift Dzire",
    capacity: "4+1",
    rate: 12,
    type: "Economy Sedan",
    icon: "fa-car-side",
  },
  {
    vehicle: "Ertiga / Rumion",
    capacity: "6+1",
    rate: 15,
    type: "Comfortable Family MPV",
    icon: "fa-car-side",
  },
  {
    vehicle: "Kia Carens",
    capacity: "6+1",
    rate: 18,
    type: "Premium Family MPV",
    icon: "fa-car-side",
  },
  {
    vehicle: "Innova Crysta",
    capacity: "7+1",
    rate: 20,
    type: "Premium MUV",
    icon: "fa-car-side",
  },
  {
    vehicle: "Innova Hycross",
    capacity: "7+1",
    rate: 26,
    type: "Luxury MPV",
    icon: "fa-car-side",
  },
  {
    vehicle: "Winger",
    capacity: "9+1 Seater",
    rate: 25,
    type: "Small Group Travel",
    icon: "fa-shuttle-van",
  },
  {
    vehicle: "Winger",
    capacity: "12 Seater",
    rate: 26,
    type: "Family & Group Travel",
    icon: "fa-shuttle-van",
  },
  {
    vehicle: "Tempo Traveller",
    capacity: "17 Seater",
    rate: 28,
    type: "Group Transportation",
    icon: "fa-shuttle-van",
  },
  {
    vehicle: "Tempo Traveller",
    capacity: "20 Seater",
    rate: 32,
    type: "Large Group Transportation",
    icon: "fa-shuttle-van",
  },
  {
    vehicle: "Force Urbania",
    capacity: "On Request",
    rate: 38,
    type: "Luxury Group Traveller",
    icon: "fa-shuttle-van",
  },
];

const highlights = [
  {
    icon: "fas fa-car-side",
    label: "TRAVEL IN COMFORT",
    title: "AC Cabs & Travellers",
  },
  {
    icon: "fas fa-road",
    label: "MINIMUM DAILY RUNNING",
    title: "300 KM / Day",
  },
  {
    icon: "fas fa-receipt",
    label: "ADDITIONAL CHARGES",
    title: "Toll, Parking & Driver Food",
  },
];

const CabRatesTable = () => {
  const handleWhatsAppClick = (vehicle, capacity, rate) => {
    const message = [
      "🚖 *CAB BOOKING ENQUIRY*",
      "*PUNE MUMBAI CAB SERVICE*",
      "━━━━━━━━━━━━━━━━━━━━",
      "",
      "Hello Pune Mumbai Cab Service Team,",
      "",
      "I would like to enquire about a cab for my upcoming journey.",
      "",
      "📋 *SELECTED VEHICLE DETAILS*",
      "",
      `🚘 Vehicle: ${vehicle}`,
      `👥 Seating Capacity: ${capacity}`,
      `💰 Listed Rate: ₹${rate}/KM`,
      "🛣️ Minimum Running: 300 KM per day",
      "",
      "📍 *MY TRAVEL REQUIREMENTS*",
      "",
      "Pickup Location:",
      "Drop Location:",
      "Travel Date:",
      "Pickup Time:",
      "Trip Type: One Way / Round Trip",
      "Number of Passengers:",
      "",
      "Please share vehicle availability, vehicle photos, complete fare details and booking confirmation procedure.",
      "",
      "Thank you!",
      "",
      "━━━━━━━━━━━━━━━━━━━━",
      "🌐 www.punemumbaicabservices.com",
      "📞 +91 9850922035",
    ].join("\n");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        message
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const assistanceMessage = encodeURIComponent(
    "Hello Pune Mumbai Cab Service Team,\n\nPlease share your latest cab rental rates, available vehicles, Pune Mumbai one-way cab fares, airport transfer charges and round-trip booking details.\n\nThank you!"
  );

  return (
    <section className="pc-rates-section">

      <div className="container">

        <div className="pc-rates-heading">

          <div className="pc-rates-heading-content">

            <span className="pc-rates-label">

              <i className="fas fa-route" aria-hidden="true" />

              PUNE MUMBAI CAB SERVICE RATE CARD

            </span>

            <h2 className="text-white">
              Premium Travel. <span>Affordable Cab Rates.</span>
            </h2>

            <p>
              Explore convenient cab rental options with Pune
              Mumbai Cab Service. Choose from comfortable sedans,
              spacious family cars, premium Innova cabs and group
              travel vehicles for Pune Mumbai journeys, airport
              transfers, corporate transportation and outstation
              trips. Contact our team for customized one-way
              and round-trip cab quotations.
            </p>

          </div>

          <a
            href={`tel:+${WHATSAPP_NUMBER}`}
            className="pc-rates-call"
          >

            <i className="fas fa-phone-alt" />

            <span>
              <small>RESERVATION HELPLINE</small>
              +91 9850922035
            </span>

          </a>

        </div>

        <div className="pc-rates-highlights">

          {highlights.map((item) => (

            <div
              className="pc-rate-highlight"
              key={item.label}
            >

              <div className="pc-highlight-icon">

                <i className={item.icon} />

              </div>

              <div>

                <span>{item.label}</span>

                <strong>{item.title}</strong>

              </div>

            </div>

          ))}

        </div>

        <div className="pc-rates-table-wrapper">

          <div className="pc-rates-table-top">

            <div>

              <span className="pc-table-eyebrow">
                CHOOSE YOUR PREFERRED VEHICLE
              </span>

              <h3>

                <i className="fas fa-list-alt" />

                Cab Rental Rate Card

              </h3>

              <p>
                Compare vehicle categories, seating capacity
                and rental rates for your upcoming journey.
              </p>

            </div>

            <span className="pc-rates-count">

              <i className="fas fa-car-side" />

              {ratesData.length} Vehicle Options

            </span>

          </div>

          <div className="pc-rates-responsive">

            <table
              className="pc-rates-table"
              aria-label="Pune Mumbai Cab Service vehicle rental rates"
            >

              <thead>

                <tr>

                  <th scope="col">VEHICLE TYPE</th>

                  <th scope="col">SEATING CAPACITY</th>

                  <th scope="col">RATE / KM</th>

                  <th scope="col">MINIMUM / DAY</th>

                  <th scope="col">EXTRA CHARGES</th>

                  <th scope="col">BOOKING</th>

                </tr>

              </thead>

              <tbody>

                {ratesData.map((item, index) => (

                  <tr key={`${item.vehicle}-${item.capacity}`}>

                    <td data-label="Vehicle">

                      <div className="pc-vehicle-info">

                        <div className="pc-vehicle-icon">

                          <i
                            className={`fas ${item.icon}`}
                            aria-hidden="true"
                          />

                        </div>

                        <div className="pc-vehicle-text">

                          <small className="pc-vehicle-number">

                            VEHICLE {String(index + 1).padStart(2, "0")}

                          </small>

                          <strong>{item.vehicle}</strong>

                          <span>{item.type}</span>

                        </div>

                      </div>

                    </td>

                    <td data-label="Seating Capacity">

                      <span className="pc-capacity">

                        <i className="fas fa-users" />

                        {item.capacity}

                      </span>

                    </td>

                    <td data-label="Rate / KM">

                      <div className="pc-rate-price">

                        <strong>₹{item.rate}</strong>

                        <small>/ KM</small>

                      </div>

                    </td>

                    <td data-label="Minimum / Day">

                      <span className="pc-km-badge">

                        <i className="fas fa-road" />

                        300 KM

                      </span>

                    </td>

                    <td data-label="Extra Charges">

                      <div className="pc-extra-charges">

                        <i className="fas fa-info-circle" />

                        <span>

                          Toll + Parking

                          <small>+ Driver Food</small>

                        </span>

                      </div>

                    </td>

                    <td data-label="Booking">

                      <button
                        type="button"
                        className="pc-rate-book-btn"
                        aria-label={`Enquire about ${item.vehicle}, ${item.capacity}`}
                        onClick={() =>
                          handleWhatsAppClick(
                            item.vehicle,
                            item.capacity,
                            item.rate
                          )
                        }
                      >

                        <i className="fab fa-whatsapp" />

                        <span>Book Now</span>

                        <i className="fas fa-arrow-right" />

                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          <div className="pc-rates-table-footer">

            <span>

              <i className="fas fa-shield-alt" />

              Confirm your complete travel fare before booking.

            </span>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${assistanceMessage}`}
              target="_blank"
              rel="noopener noreferrer"
            >

              <i className="fab fa-whatsapp" />

              Request a Quotation

              <i className="fas fa-arrow-right" />

            </a>

          </div>

        </div>

        <div className="pc-rates-bottom-note">

          <div className="pc-note-icon">

            <i className="fas fa-info-circle" />

          </div>

          <div className="pc-note-content">

            <h4>Important Cab Rental Information</h4>

            <p>
              All listed rates are calculated per kilometer
              with a minimum running of{" "}
              <strong>300 KM per day</strong>. Toll charges,
              parking fees and driver food charges are additional.
              Final rental charges may vary depending on the
              vehicle category, travel dates, route, availability
              and journey requirements. Pune Mumbai one-way
              transfers and airport drop services may have
              separate package fares. Please confirm the final
              quotation with{" "}
              <strong>Pune Mumbai Cab Service</strong>{" "}
              before confirming your reservation.
            </p>

          </div>

        </div>

        <div className="pc-rates-cta">

          <div className="pc-rates-cta-icon">

            <i className="fas fa-headset" />

          </div>

          <div className="pc-rates-cta-content">

            <span>PERSONALIZED TRAVEL ASSISTANCE</span>

            <h3>Need a Customized Cab Package?</h3>

            <p>
              Get a personalized quotation for Pune Mumbai
              daily cabs, airport pickup and drop, corporate
              transportation and outstation travel.
            </p>

          </div>

          <div className="pc-rates-cta-actions">

            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              className="pc-rates-cta-call"
            >

              <i className="fas fa-phone-alt" />

              Call Now

            </a>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${assistanceMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="pc-rates-cta-whatsapp"
            >

              <i className="fab fa-whatsapp" />

              Get Cab Fare

            </a>

          </div>

        </div>

      </div>

    </section>
  );
};

export default CabRatesTable;
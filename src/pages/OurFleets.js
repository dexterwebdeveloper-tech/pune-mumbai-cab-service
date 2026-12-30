import React, { useState, useEffect } from "react";
import "./OurFleets.css";

const WHATSAPP_NUMBER = "919850922035";
const IMAGE_PATH = "/images/fleet/";

const fleetData = [
  {
    id: 1,
    name: "Swift Dzire",
    image: "Swift-Dzire.jpg",
    category: "Sedan",
    type: "Economy Sedan",
    capacity: "4+1 Seater",
    rate: 12,
    luggage: "Compact Luggage",
    description:
      "An economical and comfortable cab for Pune Mumbai one-way trips, airport transfers, business meetings and everyday travel.",
    features: [
      "Air Conditioned",
      "Airport Transfers",
      "One Way Travel",
      "Budget Friendly",
    ],
  },
  {
    id: 2,
    name: "Maruti Ertiga",
    image: "Maruti-Ertiga.jpg",
    category: "SUV & MPV",
    type: "Family MPV",
    capacity: "6+1 Seater",
    rate: 15,
    luggage: "Family Luggage",
    description:
      "Enjoy spacious and convenient transportation for family holidays, Pune Mumbai journeys, airport pickups and outstation tours.",
    features: [
      "Air Conditioned",
      "Family Travel",
      "Spacious Interior",
      "Outstation Trips",
    ],
  },
  {
    id: 3,
    name: "Toyota Rumion",
    image: "Toyota-Rumion.jpg",
    category: "SUV & MPV",
    type: "Comfort MPV",
    capacity: "6+1 Seater",
    rate: 15,
    luggage: "Family Luggage",
    description:
      "A practical choice for comfortable intercity journeys, corporate transportation, family outings and Mumbai airport transfers.",
    features: [
      "Air Conditioned",
      "Comfortable Seating",
      "Corporate Travel",
      "Airport Pickup",
    ],
  },
  {
    id: 4,
    name: "Kia Carens",
    image: "Kia-Carens.jpg",
    category: "SUV & MPV",
    type: "Premium MPV",
    capacity: "6+1 Seater",
    rate: 18,
    luggage: "Family Luggage",
    description:
      "Experience premium comfort with a modern cabin, spacious seating and convenient transportation between Pune and Mumbai.",
    features: [
      "Premium Interior",
      "Air Conditioned",
      "Family Tours",
      "Business Travel",
    ],
  },
  {
    id: 5,
    name: "Toyota Innova",
    image: "Innova.jpg",
    category: "SUV & MPV",
    type: "Comfort MUV",
    capacity: "On Request",
    rate: null,
    luggage: "Travel Luggage",
    description:
      "A versatile vehicle for long-distance journeys, family vacations, pilgrimage tours and comfortable intercity transportation.",
    features: [
      "Spacious Cabin",
      "Air Conditioned",
      "Long Distance",
      "Family Travel",
    ],
  },
  {
    id: 6,
    name: "Innova Crysta",
    image: "Innova-Crysta.jpg",
    category: "SUV & MPV",
    type: "Premium MUV",
    capacity: "7+1 Seater",
    rate: 20,
    luggage: "Travel Luggage",
    description:
      "A premium cab for executive transportation, Mumbai airport transfers, corporate journeys and comfortable outstation travel.",
    features: [
      "Premium Comfort",
      "Executive Travel",
      "Air Conditioned",
      "Airport Transfers",
    ],
  },
  {
    id: 7,
    name: "Tempo Traveller",
    image: "Tempo-Traveller.jpg",
    category: "Group Vehicles",
    type: "Group Transportation",
    capacity: "17 / 20 Seater",
    rate: 28,
    luggage: "Group Luggage",
    description:
      "Ideal for group holidays, corporate events, wedding transportation, pilgrimage tours and long-distance group journeys.",
    features: [
      "Group Travel",
      "Air Conditioned",
      "Corporate Events",
      "Wedding Travel",
    ],
  },
  {
    id: 8,
    name: "Force Urbania",
    image: "Urbania-Bus.jpg",
    category: "Group Vehicles",
    type: "Luxury Traveller",
    capacity: "On Request",
    rate: 38,
    luggage: "Group Luggage",
    description:
      "Upgrade your group journey with premium interiors, spacious seating and executive transportation for special occasions.",
    features: [
      "Luxury Interior",
      "Premium Seating",
      "Corporate Tours",
      "Group Holidays",
    ],
  },
  {
    id: 9,
    name: "Mini Bus",
    image: "Mini-Bus.jpg",
    category: "Group Vehicles",
    type: "Large Group Transportation",
    capacity: "On Request",
    rate: null,
    luggage: "Group Luggage",
    description:
      "Convenient transportation for company outings, school picnics, wedding guests, group tours and corporate events.",
    features: [
      "Large Groups",
      "Corporate Outings",
      "Wedding Events",
      "Group Tours",
    ],
  },
];

const categories = [
  { name: "All Vehicles", icon: "fa-th-large" },
  { name: "Sedan", icon: "fa-car-side" },
  { name: "SUV & MPV", icon: "fa-car" },
  { name: "Group Vehicles", icon: "fa-shuttle-van" },
];

const OurFleets = () => {
  const [activeCategory, setActiveCategory] = useState("All Vehicles");
  const [activeImage, setActiveImage] = useState(null);

  const filteredFleet =
    activeCategory === "All Vehicles"
      ? fleetData
      : fleetData.filter(
          (vehicle) => vehicle.category === activeCategory
        );

  const selectedVehicle =
    activeImage !== null ? filteredFleet[activeImage] : null;

  const openImage = (index) => {
    setActiveImage(index);
  };

  const closeImage = () => {
    setActiveImage(null);
  };

  const nextImage = () => {
    setActiveImage((previous) =>
      previous === null
        ? null
        : (previous + 1) % filteredFleet.length
    );
  };

  const previousImage = () => {
    setActiveImage((previous) =>
      previous === null
        ? null
        : (previous - 1 + filteredFleet.length) %
          filteredFleet.length
    );
  };

  useEffect(() => {
    if (activeImage === null) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveImage(null);
      }

      if (event.key === "ArrowRight") {
        setActiveImage(
          (previous) =>
            (previous + 1) % filteredFleet.length
        );
      }

      if (event.key === "ArrowLeft") {
        setActiveImage(
          (previous) =>
            (previous - 1 + filteredFleet.length) %
            filteredFleet.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [activeImage, filteredFleet.length]);

  const bookVehicle = (vehicle) => {
    const message = [
      "🚖 *NEW CAB BOOKING ENQUIRY*",
      "*PUNE MUMBAI CAB SERVICE*",
      "━━━━━━━━━━━━━━━━━━━━",
      "",
      "Hello Pune Mumbai Cab Service Team,",
      "",
      "I am interested in booking the following vehicle.",
      "",
      "🚘 *VEHICLE DETAILS*",
      `Vehicle: ${vehicle.name}`,
      `Category: ${vehicle.type}`,
      `Seating Capacity: ${vehicle.capacity}`,
      `Rental Rate: ${
        vehicle.rate
          ? `Starting from ₹${vehicle.rate}/KM`
          : "Quotation Required"
      }`,
      "",
      "📍 *TRAVEL DETAILS*",
      "Pickup Location:",
      "Drop Location:",
      "Journey Date:",
      "Pickup Time:",
      "Trip Type: One Way / Round Trip",
      "Total Passengers:",
      "",
      "Please share vehicle availability, actual vehicle photos and complete booking charges.",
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

  const enquiryMessage = encodeURIComponent(
    "Hello Pune Mumbai Cab Service Team, please suggest a suitable vehicle for my upcoming journey and share the complete cab rental quotation. Thank you!"
  );

  return (
    <section className="pmfleet-page">
      <div className="pmfleet-hero">
        <div className="pmfleet-container">
          <div className="pmfleet-hero-grid">
            <div className="pmfleet-hero-content">
              <span className="pmfleet-eyebrow">
                <i className="fas fa-car-side" />
                PUNE MUMBAI CAB SERVICE
              </span>

              <h1>
                Our Premium <span>Fleet Collection</span>
              </h1>

              <p>
                Discover the perfect vehicle for every journey.
                From economical sedans and spacious family cars
                to premium Innova cabs and luxury group travellers,
                Pune Mumbai Cab Service offers transportation
                options for airport transfers, intercity journeys,
                corporate travel and outstation holidays.
              </p>

              <div className="pmfleet-hero-actions">
                <a
                  href="#pmfleet-collection"
                  className="pmfleet-primary-btn"
                >
                  Explore Our Fleets
                  <i className="fas fa-arrow-down" />
                </a>

                <a
                  href="tel:+919850922035"
                  className="pmfleet-outline-btn"
                >
                  <i className="fas fa-phone-alt" />
                  +91 9850922035
                </a>
              </div>
            </div>

            <div className="pmfleet-hero-vehicle">
              <span className="pmfleet-hero-tag">
                PREMIUM TRAVEL EXPERIENCE
              </span>

              <img
                src={`${IMAGE_PATH}Innova-Crysta.jpg`}
                alt="Innova Crysta cab by Pune Mumbai Cab Service"
                fetchPriority="high"
              />

              <div className="pmfleet-hero-caption">
                <div>
                  <small>FEATURED VEHICLE</small>
                  <h3>Toyota Innova Crysta</h3>
                </div>

                <i className="fas fa-car-side" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pmfleet-container">
        <div className="pmfleet-benefits">
          {[
            {
              icon: "fa-car-side",
              title: "9 Vehicle Options",
              text: "Choose Your Preferred Cab",
            },
            {
              icon: "fa-plane-departure",
              title: "Airport Transfers",
              text: "Pune, Mumbai & Navi Mumbai",
            },
            {
              icon: "fa-route",
              title: "Intercity Travel",
              text: "One Way & Round Trips",
            },
            {
              icon: "fa-users",
              title: "Group Transportation",
              text: "Family & Corporate Journeys",
            },
          ].map((item) => (
            <div
              className="pmfleet-benefit"
              key={item.title}
            >
              <div className="pmfleet-benefit-icon">
                <i className={`fas ${item.icon}`} />
              </div>

              <div>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div
          id="pmfleet-collection"
          className="pmfleet-collection"
        >
          <div className="pmfleet-section-heading">
            <span>FIND YOUR PERFECT TRAVEL PARTNER</span>

            <h2>
              Explore Our <strong>Vehicle Collection</strong>
            </h2>

            <p>
              Select a vehicle according to your seating
              requirements, travel preferences and budget.
            </p>
          </div>

          <div className="pmfleet-filter-wrapper">
            <div className="pmfleet-filters">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category.name}
                  aria-pressed={
                    activeCategory === category.name
                  }
                  className={`pmfleet-filter ${
                    activeCategory === category.name
                      ? "active"
                      : ""
                  }`}
                  onClick={() => {
                    setActiveImage(null);
                    setActiveCategory(category.name);
                  }}
                >
                  <i className={`fas ${category.icon}`} />

                  {category.name}
                </button>
              ))}
            </div>

            <div className="pmfleet-result-count">
              <i className="fas fa-check-circle" />

              {filteredFleet.length} Vehicles
            </div>
          </div>

          <div className="pmfleet-grid">
            {filteredFleet.map((vehicle, index) => (
              <article
                className="pmfleet-card"
                key={vehicle.id}
              >
                <div className="pmfleet-card-top">
                  <span className="pmfleet-card-type">
                    {vehicle.type}
                  </span>

                  <span className="pmfleet-card-number">
                    {String(vehicle.id).padStart(2, "0")}
                  </span>
                </div>

                <button
                  type="button"
                  className="pmfleet-image"
                  onClick={() => openImage(index)}
                  aria-label={`View ${vehicle.name} image`}
                >
                  <img
                    src={`${IMAGE_PATH}${vehicle.image}`}
                    alt={`${vehicle.name} rental by Pune Mumbai Cab Service`}
                    loading="lazy"
                  />

                  <span className="pmfleet-zoom">
                    <i className="fas fa-search-plus" />
                  </span>

                  <span className="pmfleet-image-label">
                    View Vehicle
                  </span>
                </button>

                <div className="pmfleet-card-body">
                  <div className="pmfleet-title-row">
                    <div>
                      <span className="pmfleet-category">
                        {vehicle.category}
                      </span>

                      <h3>{vehicle.name}</h3>
                    </div>

                    <div className="pmfleet-price">
                      {vehicle.rate ? (
                        <>
                          <small>STARTING FROM</small>

                          <strong>
                            ₹{vehicle.rate}
                            <span>/ KM</span>
                          </strong>
                        </>
                      ) : (
                        <>
                          <small>RENTAL PRICE</small>
                          <strong className="pmfleet-on-request">
                            On Request
                          </strong>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="pmfleet-specifications">
                    <div className="pmfleet-spec">
                      <i className="fas fa-users" />

                      <div>
                        <small>SEATING</small>
                        <strong>{vehicle.capacity}</strong>
                      </div>
                    </div>

                    <div className="pmfleet-spec">
                      <i className="fas fa-suitcase-rolling" />

                      <div>
                        <small>LUGGAGE</small>
                        <strong>{vehicle.luggage}</strong>
                      </div>
                    </div>
                  </div>

                  <p className="pmfleet-description">
                    {vehicle.description}
                  </p>

                  <div className="pmfleet-features">
                    {vehicle.features.map((feature) => (
                      <span key={feature}>
                        <i className="fas fa-check-circle" />
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="pmfleet-card-actions">
                    <button
                      type="button"
                      className="pmfleet-book-btn"
                      onClick={() => bookVehicle(vehicle)}
                    >
                      <i className="fab fa-whatsapp" />
                      Book Now
                      <i className="fas fa-arrow-right" />
                    </button>

                    <a
                      href="tel:+919850922035"
                      className="pmfleet-call-btn"
                      aria-label={`Call to enquire about ${vehicle.name}`}
                    >
                      <i className="fas fa-phone-alt" />
                      Call
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="pmfleet-rate-note">
            <i className="fas fa-info-circle" />

            <p>
              Listed per-kilometre rates are indicative.
              Vehicle availability, seating configuration,
              minimum running, toll, parking and other charges
              must be confirmed before booking. One-way airport
              transfers may have separate package fares.
            </p>
          </div>
        </div>

        <div className="pmfleet-bottom-cta">
          <div className="pmfleet-cta-icon">
            <i className="fas fa-headset" />
          </div>

          <div className="pmfleet-cta-content">
            <span>PERSONALIZED BOOKING ASSISTANCE</span>

            <h2>Not Sure Which Vehicle to Choose?</h2>

            <p>
              Share your travel requirements with Pune Mumbai
              Cab Service. Our team will help you choose a
              suitable vehicle and provide a personalized
              rental quotation.
            </p>
          </div>

          <div className="pmfleet-cta-actions">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${enquiryMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="pmfleet-cta-whatsapp"
            >
              <i className="fab fa-whatsapp" />
              Get a Quotation
            </a>

            <a
              href="tel:+919850922035"
              className="pmfleet-cta-call"
            >
              <i className="fas fa-phone-alt" />
              +91 9850922035
            </a>
          </div>
        </div>

        <div className="pmfleet-contact-strip">
          <div>
            <i className="fas fa-map-marker-alt" />

            <span>
              Office No. 2, Ingale Nagar, Shree Ganesh Heights,
              Behind Daulat Petrol Pump, Bhugaon, Pune,
              Maharashtra - 412115.
            </span>
          </div>

          <a href="mailto:booking@punemumbaicabservices.com">
            <i className="fas fa-envelope" />
            booking@punemumbaicabservices.com
          </a>
        </div>
      </div>

      {selectedVehicle && (
        <div
          className="pmfleet-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedVehicle.name} image preview`}
          onClick={closeImage}
        >
          <button
            type="button"
            className="pmfleet-lightbox-close"
            onClick={closeImage}
            aria-label="Close image preview"
            autoFocus
          >
            <i className="fas fa-times" />
          </button>

          <div
            className="pmfleet-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="pmfleet-lightbox-heading">
              <div>
                <span>PUNE MUMBAI CAB SERVICE</span>
                <h3>{selectedVehicle.name}</h3>
              </div>

              <strong>
                {activeImage + 1} / {filteredFleet.length}
              </strong>
            </div>

            <div className="pmfleet-lightbox-image">
              <img
                key={selectedVehicle.id}
                src={`${IMAGE_PATH}${selectedVehicle.image}`}
                alt={selectedVehicle.name}
              />

              <button
                type="button"
                className="pmfleet-slide-btn pmfleet-prev"
                onClick={previousImage}
                aria-label="Previous vehicle"
              >
                <i className="fas fa-chevron-left" />
              </button>

              <button
                type="button"
                className="pmfleet-slide-btn pmfleet-next"
                onClick={nextImage}
                aria-label="Next vehicle"
              >
                <i className="fas fa-chevron-right" />
              </button>
            </div>

            <div className="pmfleet-thumbnails">
              {filteredFleet.map((vehicle, index) => (
                <button
                  type="button"
                  key={vehicle.id}
                  aria-label={`View ${vehicle.name}`}
                  aria-pressed={activeImage === index}
                  className={`pmfleet-thumbnail ${
                    activeImage === index ? "active" : ""
                  }`}
                  onClick={() => setActiveImage(index)}
                >
                  <img
                    src={`${IMAGE_PATH}${vehicle.image}`}
                    alt={vehicle.name}
                  />
                </button>
              ))}
            </div>

            <div className="pmfleet-lightbox-footer">
              <span>
                <i className="fas fa-users" />
                {selectedVehicle.capacity}
              </span>

              <button
                type="button"
                onClick={() => bookVehicle(selectedVehicle)}
              >
                <i className="fab fa-whatsapp" />
                Book This Vehicle
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default OurFleets;
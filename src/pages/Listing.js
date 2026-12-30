import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "./Listing.css";

const PHONE = "+919850922035";
const WHATSAPP = "919850922035";

const carData = [
  {
    id: 1,
    image: "/images/fleet/Swift-Dzire.jpg",
    brand: "Maruti Suzuki",
    title: "Swift Dzire",
    category: "Sedan",
    persons: "4 Passengers",
    luggage: "Luggage Space",
    type: "Sedan Cab",
    service: "Airport & Daily Trips",
  },
  {
    id: 2,
    image: "/images/fleet/Maruti-Ertiga.jpg",
    brand: "Maruti Suzuki",
    title: "Maruti Ertiga",
    category: "SUV & MUV",
    persons: "6 Passengers",
    luggage: "Luggage Space",
    type: "Family Cab",
    service: "Family & Outstation",
  },
  {
    id: 3,
    image: "/images/fleet/Innova-Crysta.jpg",
    brand: "Toyota",
    title: "Toyota Innova Crysta",
    category: "Premium",
    persons: "6–7 Passengers",
    luggage: "Luggage Space",
    type: "Premium Cab",
    service: "Airport & Outstation",
  },
  {
    id: 4,
    image: "/images/fleet/Kia-Carens.jpg",
    brand: "Kia",
    title: "Kia Carens",
    category: "SUV & MUV",
    persons: "6 Passengers",
    luggage: "Luggage Space",
    type: "Comfort Cab",
    service: "Family & Business",
  },
  {
    id: 5,
    image: "/images/fleet/Toyota-Rumion.jpg",
    brand: "Toyota",
    title: "Toyota Rumion",
    category: "SUV & MUV",
    persons: "6 Passengers",
    luggage: "Luggage Space",
    type: "Family Cab",
    service: "Daily & Outstation",
  },
  {
    id: 6,
    image: "/images/fleet/Innova.jpg",
    brand: "Toyota",
    title: "Toyota Innova",
    category: "Premium",
    persons: "6–7 Passengers",
    luggage: "Luggage Space",
    type: "Premium Cab",
    service: "Family & Airport",
  },
  {
    id: 7,
    image: "/images/fleet/Tempo-Traveller.jpg",
    brand: "Force Motors",
    title: "Tempo Traveller",
    category: "Group Travel",
    persons: "Multiple Seats",
    luggage: "Luggage Space",
    type: "Group Traveller",
    service: "Group & Family Tours",
  },
  {
    id: 8,
    image: "/images/fleet/Urbania-Bus.jpg",
    brand: "Force Motors",
    title: "Force Urbania",
    category: "Group Travel",
    persons: "Multiple Seats",
    luggage: "Luggage Space",
    type: "Luxury Traveller",
    service: "Corporate & Group",
  },
  {
    id: 9,
    image: "/images/fleet/Mini-Bus.jpg",
    brand: "Mini Bus",
    title: "Mini Bus",
    category: "Group Travel",
    persons: "Multiple Seats",
    luggage: "Luggage Space",
    type: "Group Transport",
    service: "Events & Group Tours",
  },
];

const categories = [
  "All Vehicles",
  "Sedan",
  "SUV & MUV",
  "Premium",
  "Group Travel",
];

const Listing = () => {
  const [activeTab, setActiveTab] = useState("All Vehicles");

  const filteredCars =
    activeTab === "All Vehicles"
      ? carData
      : carData.filter((car) => car.category === activeTab);

  const getWhatsAppLink = (car) => {
    const message = `Hello Pune Mumbai Cab Services,

I would like to book a cab.

Vehicle: ${car.title}
Vehicle Category: ${car.category}

Pickup Location:
Drop Location:
Travel Date:
Pickup Time:
Number of Passengers:
Trip Type: One Way / Round Trip

Please share availability and best fare.

Thank you.`;

    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
      message
    )}`;
  };

  return (
    <section className="listing-one pmcs-listing">
      <div className="pmcs-listing-decoration"></div>

      <div className="container">

        <div className="section-title text-center sec-title-animation animation-style1">

          <div className="section-title__tagline-box justify-content-center">

            <div className="section-title__tagline-shape">
              <img
                src="/images/shapes/section-title-tagline-shape-2.png"
                alt=""
              />
            </div>

            <span className="section-title__tagline">
              Choose Your Perfect Ride
            </span>

          </div>

          <h2 className="section-title__title title-animation">
            Pune Mumbai Cab Fleet
          </h2>

          <p className="pmcs-listing-intro">
            Explore our range of comfortable cabs, premium
            vehicles and group travel options for Pune Mumbai
            journeys, airport transfers and outstation trips.
          </p>

        </div>

        <div className="listing-one__tab-box listing-one-tabs-box">

          <div className="pmcs-fleet-tabs">

            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={`pmcs-fleet-tab ${
                  activeTab === category ? "active" : ""
                }`}
                onClick={() => setActiveTab(category)}
                aria-pressed={activeTab === category}
              >
                {category === "All Vehicles" && (
                  <i className="fas fa-th-large"></i>
                )}

                {category === "Sedan" && (
                  <i className="fas fa-car"></i>
                )}

                {category === "SUV & MUV" && (
                  <i className="fas fa-car-side"></i>
                )}

                {category === "Premium" && (
                  <i className="fas fa-crown"></i>
                )}

                {category === "Group Travel" && (
                  <i className="fas fa-bus"></i>
                )}

                <span>{category}</span>
              </button>
            ))}

          </div>

          <div className="pmcs-fleet-results">
            <span>
              <i className="fas fa-car-side"></i>
              {" "}
              {filteredCars.length} Vehicle Options
            </span>

            <span className="pmcs-fleet-results-right">
              Pune • Mumbai • Airport
            </span>
          </div>

          <div className="p-tabs-content">
            <div className="p-tab active-tab" key={activeTab}>
              <div className="listing-one__inner">

                <Swiper
                  key={activeTab}
                  modules={[Navigation, Autoplay]}
                  navigation={filteredCars.length > 1}
                  loop={filteredCars.length > 3}
                  watchOverflow={true}
                  speed={700}
                  spaceBetween={24}
                  slidesPerView={1}
                  autoplay={
                    filteredCars.length > 3
                      ? {
                          delay: 3500,
                          disableOnInteraction: false,
                          pauseOnMouseEnter: true,
                        }
                      : false
                  }
                  breakpoints={{
                    0: {
                      slidesPerView: 1,
                      spaceBetween: 15,
                    },
                    576: {
                      slidesPerView: 1,
                      spaceBetween: 18,
                    },
                    768: {
                      slidesPerView: 2,
                      spaceBetween: 20,
                    },
                    1200: {
                      slidesPerView: 3,
                      spaceBetween: 24,
                    },
                  }}
                  className="listing-one__carousel listing-swiper pmcs-fleet-swiper"
                >

                  {filteredCars.map((car) => (
                    <SwiperSlide key={car.id}>

                      <div className="listing-one__single pmcs-fleet-card">

                        <div className="listing-one__img pmcs-fleet-image">

                          <img
                            src={car.image}
                            alt={`${car.title} Pune Mumbai Cab Service`}
                            loading="lazy"
                          />

                          <div className="pmcs-fleet-category">
                            <i className="fas fa-car-side"></i>
                            {car.category}
                          </div>

                          <div className="listing-one__brand-name">
                            <p>{car.brand}</p>
                          </div>

                        </div>

                        <div className="listing-one__content pmcs-fleet-content">

                          <div className="pmcs-fleet-type">
                            {car.type}
                          </div>

                          <h3 className="listing-one__title">
                            {car.title}
                          </h3>

                          <div className="pmcs-fleet-divider"></div>

                          <div className="pmcs-fleet-features">

                            <div className="pmcs-fleet-feature">
                              <i className="fas fa-users"></i>
                              <span>{car.persons}</span>
                            </div>

                            <div className="pmcs-fleet-feature">
                              <i className="fas fa-snowflake"></i>
                              <span>AC Vehicle</span>
                            </div>

                            <div className="pmcs-fleet-feature">
                              <i className="fas fa-user-tie"></i>
                              <span>With Driver</span>
                            </div>

                            <div className="pmcs-fleet-feature">
                              <i className="fas fa-suitcase"></i>
                              <span>{car.luggage}</span>
                            </div>

                            <div className="pmcs-fleet-feature">
                              <i className="fas fa-route"></i>
                              <span>One Way / Return</span>
                            </div>

                            <div className="pmcs-fleet-feature">
                              <i className="fas fa-map-marker-alt"></i>
                              <span>Doorstep Pickup</span>
                            </div>

                          </div>

                          <div className="pmcs-fleet-service">
                            <i className="fas fa-check-circle"></i>
                            {car.service}
                          </div>

                          <div className="pmcs-fleet-fare">

                            <div>
                              <span className="pmcs-fare-label">
                                Cab Booking
                              </span>

                              <h4>Get Best Fare</h4>
                            </div>

                            <div className="pmcs-fare-icon">
                              <i className="fas fa-rupee-sign"></i>
                            </div>

                          </div>

                          <div className="pmcs-fleet-actions">

                            <a
                              href={`tel:${PHONE}`}
                              className="pmcs-fleet-call"
                              aria-label={`Call to book ${car.title}`}
                            >
                              <i className="fas fa-phone-alt"></i>
                              Call Now
                            </a>

                            <a
                              href={getWhatsAppLink(car)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="pmcs-fleet-whatsapp"
                              aria-label={`Book ${car.title} on WhatsApp`}
                            >
                              <i className="fab fa-whatsapp"></i>
                              Book Now
                            </a>

                          </div>

                        </div>

                      </div>

                    </SwiperSlide>
                  ))}

                </Swiper>

              </div>
            </div>
          </div>

          <div className="pmcs-fleet-bottom">

            <div className="pmcs-fleet-bottom-text">

              <div className="pmcs-fleet-bottom-icon">
                <i className="fas fa-headset"></i>
              </div>

              <div>
                <h4>Need Help Choosing Your Cab?</h4>
                <p>
                  Contact us for vehicle availability and booking.
                </p>
              </div>

            </div>

            <a
              href="/our-fleet"
              className="pmcs-view-fleet"
            >
              View Complete Fleet
              <i className="fas fa-arrow-right"></i>
            </a>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Listing;
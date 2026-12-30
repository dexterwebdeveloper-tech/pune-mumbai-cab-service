import React, { useState } from "react";
import "./Booking.css";

const vehicles = [
  "Swift Dzire",
  "Maruti Ertiga",
  "Toyota Rumion",
  "Kia Carens",
  "Toyota Innova",
  "Innova Crysta",
  "Tempo Traveller",
  "Force Urbania",
  "Mini Bus",
];

const locations = [
  "Pune",
  "Mumbai",
  "Pimpri Chinchwad",
  "Pune Airport",
  "Mumbai Airport Terminal 1",
  "Mumbai Airport Terminal 2",
  "Navi Mumbai International Airport",
  "Navi Mumbai",
  "Thane",
  "Panvel",
  "Borivali",
  "Andheri",
  "Bandra",
  "Powai",
  "Dadar",
  "Kharadi",
  "Hinjawadi",
  "Wakad",
  "Baner",
  "Bavdhan",
  "Bhugaon",
  "Viman Nagar",
  "Kothrud",
  "Hadapsar",
  "Shivaji Nagar",
  "Pimple Saudagar",
];

const getToday = () => {
  const date = new Date();

  const year = date.getFullYear();

  const month = String(date.getMonth() + 1).padStart(2, "0");

  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const Booking = () => {
  const [formData, setFormData] = useState({
    tripType: "One Way",
    name: "",
    mobile: "",
    pickup: "",
    dropoff: "",
    carType: "",
    date: "",
    time: "",
    returnDate: "",
  });

  const [error, setError] = useState("");

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setError("");
    setStatus("");

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "mobile"
          ? value.replace(/\D/g, "").slice(0, 10)
          : value,
      ...(name === "date" &&
      prev.returnDate &&
      prev.returnDate < value
        ? { returnDate: "" }
        : {}),
    }));
  };

  const handleTripType = (tripType) => {
    setError("");
    setStatus("");

    setFormData((prev) => ({
      ...prev,
      tripType,
      returnDate:
        tripType === "Round Trip" ? prev.returnDate : "",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setStatus("");

    if (
      !formData.name.trim() ||
      !formData.pickup.trim() ||
      !formData.dropoff.trim() ||
      !formData.carType ||
      !formData.date ||
      !formData.time
    ) {
      setError("Please complete all required booking details.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (
      formData.pickup.trim().toLowerCase() ===
      formData.dropoff.trim().toLowerCase()
    ) {
      setError("Pickup and drop locations must be different.");
      return;
    }

    const pickupDateTime = new Date(
      `${formData.date}T${formData.time}`
    );

    if (
      Number.isNaN(pickupDateTime.getTime()) ||
      pickupDateTime.getTime() < Date.now()
    ) {
      setError("Please select a future pickup date and time.");
      return;
    }

    if (
      formData.tripType === "Round Trip" &&
      !formData.returnDate
    ) {
      setError("Please select your return date.");
      return;
    }

    if (
      formData.tripType === "Round Trip" &&
      formData.returnDate < formData.date
    ) {
      setError("Return date cannot be before the pickup date.");
      return;
    }

    const formattedDate = formData.date
      .split("-")
      .reverse()
      .join("-");

    const formattedReturnDate = formData.returnDate
      ? formData.returnDate.split("-").reverse().join("-")
      : "";

    const message = [
      "*PUNE MUMBAI CAB SERVICES*",
      "",
      "*New Cab Booking Enquiry*",
      "",
      `*Trip Type:* ${formData.tripType}`,
      `*Customer Name:* ${formData.name.trim()}`,
      `*Mobile Number:* +91 ${formData.mobile}`,
      "",
      `*Pickup Location:* ${formData.pickup.trim()}`,
      `*Drop Location:* ${formData.dropoff.trim()}`,
      `*Preferred Vehicle:* ${formData.carType}`,
      `*Pickup Date:* ${formattedDate}`,
      `*Pickup Time:* ${formData.time}`,
      ...(formData.tripType === "Round Trip"
        ? [`*Return Date:* ${formattedReturnDate}`]
        : []),
      "",
      "Please share cab availability and the best applicable fare.",
      "",
      "Thank you!",
      "www.punemumbaicabservices.com",
    ].join("\n");

    const whatsappURL = `https://wa.me/919850922035?text=${encodeURIComponent(
      message
    )}`;

    setStatus(
      "Your enquiry is ready. Please send the message in WhatsApp to complete your booking request."
    );

    window.location.assign(whatsappURL);
  };

  return (
    <section className="booking-one pmcs-booking">

      <div className="booking-one__wrap">

        <div
          className="booking-one__bg"
          style={{
            backgroundImage:
              "url(/images/backgrounds/booking-one-bg.jpg)",
          }}
        ></div>

        <div className="pmcs-booking-overlay"></div>

        <div className="container">

          <div className="row align-items-center pmcs-booking-row">

            <div className="col-xl-6 col-lg-5">

              <div className="booking-one__left pmcs-booking-left">

                <div className="pmcs-booking-tagline">

                  <i className="fas fa-route"></i>

                  Pune Mumbai Cab Services

                </div>

                <h2 className="pmcs-booking-heading">
                  Book Pune Mumbai
                  <span> Cabs Online</span>
                </h2>

                <p className="pmcs-booking-description">
                  Book comfortable Pune to Mumbai cabs,
                  Mumbai to Pune taxis, airport transfers
                  and daily cab services with convenient
                  doorstep pickup and flexible travel options.
                </p>

                <div className="pmcs-booking-highlights">

                  <div>
                    <i className="fas fa-check-circle"></i>
                    One Way & Round Trip
                  </div>

                  <div>
                    <i className="fas fa-check-circle"></i>
                    Airport Pickup & Drop
                  </div>

                  <div>
                    <i className="fas fa-check-circle"></i>
                    Daily & Corporate Cabs
                  </div>

                  <div>
                    <i className="fas fa-check-circle"></i>
                    Multiple Vehicle Options
                  </div>

                </div>

              
                <div className="booking-one__shape-1">

                  <img
                    src="/images/shapes/booking-one-shape-1.png"
                    alt=""
                  />

                </div>

                <a
                  href="tel:+919850922035"
                  className="pmcs-booking-support"
                >

                  <div className="pmcs-booking-support-icon">

                    <i className="fas fa-headset"></i>

                  </div>

                  <div>

                    <span>Need Cab Booking Assistance?</span>

                    <h4>+91 98509 22035</h4>

                  </div>

                  <i className="fas fa-arrow-right pmcs-support-arrow"></i>

                </a>

              </div>

            </div>

            <div className="col-xl-6 col-lg-7">

              <div className="booking-one__right pmcs-booking-right">

                <div className="booking-one__content">

                  <div className="booking-one__title-box">

                    <div
                      className="booking-one__title-shape"
                      style={{
                        backgroundImage:
                          "url(/images/shapes/book-one-title-shape-1.png)",
                      }}
                    ></div>

                    <div className="pmcs-booking-title-icon">

                      <i className="fas fa-car-side"></i>

                    </div>

                    <div className="pmcs-booking-title-content">

                      <span>Easy Online Cab Booking</span>

                      <h3 className="booking-one__title">
                        Book Your Cab
                      </h3>

                      <p>
                        Enter your travel details to get a cab quote.
                      </p>

                    </div>

                  </div>

                  <form
                    className="booking-one__form pmcs-booking-form"
                    onSubmit={handleSubmit}
                  >

                    <div className="pmcs-trip-type">

                      <p className="booking-one__input-title">
                        <i className="fas fa-route"></i>
                        Select Trip Type
                      </p>

                      <div className="pmcs-trip-buttons">

                        {[
                          {
                            name: "One Way",
                            icon: "fas fa-arrow-right",
                          },
                          {
                            name: "Round Trip",
                            icon: "fas fa-exchange-alt",
                          },
                          {
                            name: "Airport Transfer",
                            icon: "fas fa-plane",
                          },
                        ].map((trip) => (

                          <button
                            type="button"
                            key={trip.name}
                            className={`pmcs-trip-btn ${
                              formData.tripType === trip.name
                                ? "active"
                                : ""
                            }`}
                            onClick={() =>
                              handleTripType(trip.name)
                            }
                            aria-pressed={
                              formData.tripType === trip.name
                            }
                          >

                            <i className={trip.icon}></i>

                            <span>{trip.name}</span>

                          </button>

                        ))}

                      </div>

                    </div>

                    <div className="row pmcs-form-row">

                      <div className="col-md-6">

                        <div className="booking-one__input-box">

                          <label
                            htmlFor="booking-name"
                            className="booking-one__input-title"
                          >
                            <i className="fas fa-user"></i>
                            Full Name
                            <span className="pmcs-required">*</span>
                          </label>

                          <input
                            id="booking-name"
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={handleChange}
                            autoComplete="name"
                            maxLength={80}
                            required
                          />

                        </div>

                      </div>

                      <div className="col-md-6">

                        <div className="booking-one__input-box">

                          <label
                            htmlFor="booking-mobile"
                            className="booking-one__input-title"
                          >
                            <i className="fas fa-phone-alt"></i>
                            Mobile Number
                            <span className="pmcs-required">*</span>
                          </label>

                          <div className="pmcs-mobile-input">

                            <span className="pmcs-country-code">
                              +91
                            </span>

                            <input
                              id="booking-mobile"
                              type="tel"
                              name="mobile"
                              placeholder="Mobile number"
                              value={formData.mobile}
                              onChange={handleChange}
                              maxLength={10}
                              inputMode="numeric"
                              autoComplete="tel-national"
                              pattern="[6-9][0-9]{9}"
                              required
                            />

                          </div>

                        </div>

                      </div>

                      <div className="col-md-6">

                        <div className="booking-one__input-box">

                          <label
                            htmlFor="booking-pickup"
                            className="booking-one__input-title"
                          >
                            <i className="fas fa-map-marker-alt"></i>
                            Pickup Location
                            <span className="pmcs-required">*</span>
                          </label>

                          <input
                            id="booking-pickup"
                            type="text"
                            name="pickup"
                            list="pmcs-booking-locations"
                            placeholder="Enter pickup location"
                            value={formData.pickup}
                            onChange={handleChange}
                            required
                          />

                        </div>

                      </div>

                      <div className="col-md-6">

                        <div className="booking-one__input-box">

                          <label
                            htmlFor="booking-dropoff"
                            className="booking-one__input-title"
                          >
                            <i className="fas fa-map-marker-alt"></i>
                            Drop Location
                            <span className="pmcs-required">*</span>
                          </label>

                          <input
                            id="booking-dropoff"
                            type="text"
                            name="dropoff"
                            list="pmcs-booking-locations"
                            placeholder="Enter drop location"
                            value={formData.dropoff}
                            onChange={handleChange}
                            required
                          />

                        </div>

                      </div>

                      <datalist id="pmcs-booking-locations">

                        {locations.map((location) => (
                          <option
                            key={location}
                            value={location}
                          />
                        ))}

                      </datalist>

                      <div className="col-12">

                        <div className="booking-one__input-box">

                          <label
                            htmlFor="booking-car"
                            className="booking-one__input-title"
                          >
                            <i className="fas fa-car-side"></i>
                            Select Your Cab
                            <span className="pmcs-required">*</span>
                          </label>

                          <div className="pmcs-booking-select">

                            <select
                              id="booking-car"
                              name="carType"
                              value={formData.carType}
                              onChange={handleChange}
                              required
                            >

                              <option value="">
                                Choose your preferred vehicle
                              </option>

                              {vehicles.map((vehicle) => (
                                <option
                                  key={vehicle}
                                  value={vehicle}
                                >
                                  {vehicle}
                                </option>
                              ))}

                            </select>

                            <i className="fas fa-chevron-down"></i>

                          </div>

                        </div>

                      </div>

                      <div className="col-md-6">

                        <div className="booking-one__input-box">

                          <label
                            htmlFor="booking-date"
                            className="booking-one__input-title"
                          >
                            <i className="fas fa-calendar-alt"></i>
                            Pickup Date
                            <span className="pmcs-required">*</span>
                          </label>

                          <input
                            id="booking-date"
                            type="date"
                            name="date"
                            min={getToday()}
                            value={formData.date}
                            onChange={handleChange}
                            required
                          />

                        </div>

                      </div>

                      <div className="col-md-6">

                        <div className="booking-one__input-box">

                          <label
                            htmlFor="booking-time"
                            className="booking-one__input-title"
                          >
                            <i className="fas fa-clock"></i>
                            Pickup Time
                            <span className="pmcs-required">*</span>
                          </label>

                          <input
                            id="booking-time"
                            type="time"
                            name="time"
                            value={formData.time}
                            onChange={handleChange}
                            required
                          />

                        </div>

                      </div>

                      {formData.tripType === "Round Trip" && (

                        <div className="col-12">

                          <div className="booking-one__input-box">

                            <label
                              htmlFor="booking-return"
                              className="booking-one__input-title"
                            >
                              <i className="fas fa-calendar-check"></i>
                              Return Date
                              <span className="pmcs-required">*</span>
                            </label>

                            <input
                              id="booking-return"
                              type="date"
                              name="returnDate"
                              min={formData.date || getToday()}
                              value={formData.returnDate}
                              onChange={handleChange}
                              required
                            />

                          </div>

                        </div>

                      )}

                      {error && (

                        <div className="col-12">

                          <div
                            className="pmcs-booking-error"
                            role="alert"
                          >

                            <i className="fas fa-exclamation-circle"></i>

                            {error}

                          </div>

                        </div>

                      )}

                      {status && (

                        <div className="col-12">

                          <div
                            className="pmcs-booking-status"
                            role="status"
                          >

                            {status}

                          </div>

                        </div>

                      )}

                      <div className="col-12">

                        <div className="booking-one__btn-box">

                          <button
                            type="submit"
                            className="pmcs-booking-submit"
                          >

                            <i className="fab fa-whatsapp"></i>

                            <span>Book Now on WhatsApp</span>

                            <i className="fas fa-arrow-right"></i>

                          </button>

                        </div>

                      </div>

                    </div>

                    <div className="pmcs-booking-form-footer">

                      <i className="fas fa-info-circle"></i>

                      <span>
                        Fare and booking confirmation are subject
                        to vehicle availability.
                      </span>

                    </div>

                  </form>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Booking;
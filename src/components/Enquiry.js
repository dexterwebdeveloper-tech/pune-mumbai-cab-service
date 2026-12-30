import React, { useState } from "react";
import "./Enquiry.css";

const WHATSAPP_NUMBER = "919850922035";

const contact = {
  name: "Pune Mumbai Cab Service",
  phone: "+91 9850922035",
  phoneLink: "tel:+919850922035",
  email: "booking@punemumbaicabservices.com",
  website: "https://www.punemumbaicabservices.com/",
  websiteName: "www.punemumbaicabservices.com",
  address:
    "Office No. 2, Ingale Nagar, Shree Ganesh Heights, Behind Daulat Petrol Pump, Bhugaon, Pune, Maharashtra - 412115."
};

const initialFormData = {
  fullname: "",
  email: "",
  phone: "",
  vehicle: "",
  pickup: "",
  drop: "",
  triptype: "Pune to Mumbai Cab",
  date: "",
  time: "",
  returnDate: "",
  passengers: "1-4",
  message: ""
};

const vehicleGroups = [
  {
    label: "Sedan Cars",
    vehicles: [
      "Maruti Suzuki Dzire",
      "Hyundai Aura",
      "Hyundai Xcent",
      "Honda Amaze",
      "Maruti Suzuki Ciaz"
    ]
  },
  {
    label: "SUV / MUV / MPV Cars",
    vehicles: [
      "Maruti Suzuki Ertiga",
      "Toyota Rumion",
      "Kia Carens",
      "Toyota Innova",
      "Toyota Innova Crysta",
      "Toyota Innova Hycross"
    ]
  },
  {
    label: "Tempo Traveller - Subject to Availability",
    vehicles: [
      "9 Seater Tempo Traveller",
      "12 Seater Tempo Traveller",
      "13 Seater Tempo Traveller",
      "17 Seater Tempo Traveller",
      "20 Seater Tempo Traveller",
      "26 Seater Tempo Traveller"
    ]
  },
  {
    label: "Force Urbania - Subject to Availability",
    vehicles: [
      "10 Seater Force Urbania",
      "12 Seater Force Urbania",
      "13 Seater Force Urbania",
      "16 Seater Force Urbania",
      "17 Seater Force Urbania"
    ]
  },
  {
    label: "Group Vehicles - Subject to Availability",
    vehicles: [
      "20 Seater Mini Bus",
      "25 Seater Mini Bus",
      "32 Seater Mini Bus",
      "35 Seater Bus",
      "40 Seater Bus",
      "45 Seater Bus",
      "50 Seater Bus",
      "Other Vehicle"
    ]
  }
];

const tripTypes = [
  "Pune to Mumbai Cab",
  "Mumbai to Pune Cab",
  "Pune to Mumbai Airport Cab",
  "Mumbai Airport to Pune Cab",
  "Pune to Navi Mumbai Airport Cab",
  "Navi Mumbai Airport to Pune Cab",
  "Pune Airport Transfer",
  "Mumbai Airport Transfer",
  "Navi Mumbai Airport Transfer",
  "One Way Trip",
  "Round Trip",
  "Pune - Mumbai - Pune Round Trip",
  "Mumbai - Pune - Mumbai Round Trip",
  "Pune Mumbai Daily Cab",
  "Pune Local Cab",
  "Mumbai Local Cab",
  "Navi Mumbai Local Cab",
  "Pune Outstation Trip",
  "Mumbai Outstation Trip",
  "Corporate Cab Service",
  "Daily Office Pickup & Drop",
  "Monthly Car Rental",
  "Business Travel",
  "Family Tour",
  "Wedding Transportation",
  "Pilgrimage / Darshan",
  "Maharashtra Tour",
  "Goa Tour",
  "Pan India Cab Service"
];

const passengerOptions = [
  "1-4",
  "5-6",
  "7",
  "8-12",
  "13-17",
  "18-26",
  "27-35",
  "36-50",
  "50+"
];

const travelBenefits = [
  {
    icon: "fas fa-route",
    title: "Pune Mumbai Connectivity",
    description:
      "Plan convenient intercity journeys between Pune, Mumbai, Thane, Panvel and Navi Mumbai."
  },
  {
    icon: "fas fa-plane-departure",
    title: "Airport Pickup & Drop",
    description:
      "Request scheduled transportation for Pune, Mumbai and Navi Mumbai airport transfers."
  },
  {
    icon: "fas fa-car-side",
    title: "Multiple Vehicle Options",
    description:
      "Choose your preferred sedan, Ertiga, Kia Carens, Innova Crysta or premium SUV."
  },
  {
    icon: "fas fa-briefcase",
    title: "Corporate Travel Solutions",
    description:
      "Enquire about business travel, employee transportation and regular intercity cab requirements."
  },
  {
    icon: "fas fa-wallet",
    title: "Personalized Travel Quotation",
    description:
      "Request vehicle availability, rental rates, trip inclusions and applicable travel charges."
  },
  {
    icon: "fab fa-whatsapp",
    title: "Direct WhatsApp Enquiry",
    description:
      "Share your journey requirements directly with our booking team through WhatsApp."
  }
];

const destinations = [
  "Pune",
  "Mumbai",
  "Navi Mumbai",
  "Thane",
  "Panvel",
  "Andheri",
  "Borivali",
  "Bandra",
  "Powai",
  "Dadar",
  "Kharghar",
  "Vashi",
  "Lonavala",
  "Shirdi",
  "Nashik",
  "Mahabaleshwar",
  "Kolhapur",
  "Goa"
];

const getTodayLocal = () => {
  const now = new Date();

  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
  ].join("-");
};

const formatDate = (date) =>
  date
    ? new Date(`${date}T00:00:00`).toLocaleDateString(
        "en-IN",
        {
          day: "2-digit",
          month: "long",
          year: "numeric"
        }
      )
    : "Not Specified";

const FormField = ({
  name,
  label,
  type = "text",
  value,
  onChange,
  required = false,
  children,
  icon,
  ...props
}) => (
  <div className="pmce-field">

    <label htmlFor={`pmce-${name}`}>
      {label}
      {required && <span> *</span>}
    </label>

    <div className="pmce-input-wrap">

      {icon && (
        <i
          className={`${icon} pmce-input-icon`}
          aria-hidden="true"
        />
      )}

      {children ? (
        <select
          id={`pmce-${name}`}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          {...props}
        >
          {children}
        </select>
      ) : (
        <input
          id={`pmce-${name}`}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          {...props}
        />
      )}

    </div>

  </div>
);

const GroupHeading = ({
  icon,
  title,
  description,
  number
}) => (
  <div className="pmce-group-heading">

    <div className="pmce-group-icon">
      <i className={icon} aria-hidden="true" />
    </div>

    <div className="pmce-group-content">
      <h3>{title}</h3>
      <p>{description}</p>
    </div>

    <span className="pmce-step">
      {number}
    </span>

  </div>
);

export default function Enquiry() {
  const [formData, setFormData] = useState(initialFormData);
  const [status, setStatus] = useState("");

  const isRoundTrip = /round trip/i.test(formData.triptype);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => {
      const updated = {
        ...previous,
        [name]:
          name === "phone"
            ? value.replace(/\D/g, "").slice(0, 10)
            : value
      };

      if (
        name === "date" &&
        updated.returnDate &&
        updated.returnDate < value
      ) {
        updated.returnDate = "";
      }

      if (
        name === "triptype" &&
        !/round trip/i.test(value)
      ) {
        updated.returnDate = "";
      }

      return updated;
    });

    setStatus("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const phone = formData.phone.replace(/\D/g, "");

    if (!formData.fullname.trim()) {
      return setStatus("Please enter your full name.");
    }

    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email.trim()
      )
    ) {
      return setStatus("Please enter a valid email address.");
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      return setStatus(
        "Please enter a valid 10-digit Indian mobile number."
      );
    }

    if (!formData.vehicle) {
      return setStatus("Please select your preferred vehicle.");
    }

    if (!formData.pickup.trim()) {
      return setStatus("Please enter your pickup location.");
    }

    if (!formData.drop.trim()) {
      return setStatus("Please enter your drop location.");
    }

    if (
      !formData.date ||
      formData.date < getTodayLocal()
    ) {
      return setStatus(
        "Please select today or a future travel date."
      );
    }

    if (!formData.time) {
      return setStatus("Please select your pickup time.");
    }

    if (
      new Date(
        `${formData.date}T${formData.time}`
      ) < new Date()
    ) {
      return setStatus(
        "Please select a future pickup time."
      );
    }

    if (
      isRoundTrip &&
      (
        !formData.returnDate ||
        formData.returnDate < formData.date
      )
    ) {
      return setStatus(
        "Please select a valid return date."
      );
    }

    const formattedTime = new Date(
      `${formData.date}T${formData.time}`
    ).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });

    const whatsappMessage = [
      "🚖 *NEW CAB BOOKING ENQUIRY*",
      "*PUNE MUMBAI CAB SERVICE*",
      "━━━━━━━━━━━━━━━━━━━━",
      "",
      "👤 *CUSTOMER INFORMATION*",
      `Full Name: ${formData.fullname.trim()}`,
      `Mobile Number: +91 ${phone}`,
      `Email: ${formData.email.trim() || "Not Provided"}`,
      "",
      "🚘 *VEHICLE INFORMATION*",
      `Preferred Vehicle: ${formData.vehicle}`,
      `Number of Passengers: ${formData.passengers}`,
      "",
      "📍 *JOURNEY INFORMATION*",
      `Pickup Location: ${formData.pickup.trim()}`,
      `Drop Location: ${formData.drop.trim()}`,
      `Trip Type: ${formData.triptype}`,
      `Travel Date: ${formatDate(formData.date)}`,
      `Pickup Time: ${formattedTime}`,
      ...(isRoundTrip
        ? [
            `Return Date: ${formatDate(
              formData.returnDate
            )}`
          ]
        : []),
      "",
      "📝 *ADDITIONAL REQUIREMENTS*",
      formData.message.trim() ||
        "No additional requirements",
      "",
      "Hello Pune Mumbai Cab Service Team,",
      "",
      "Please confirm vehicle availability and share the best suitable travel quotation, vehicle details and applicable booking charges.",
      "",
      "Thank you!",
      "━━━━━━━━━━━━━━━━━━━━",
      "🌐 www.punemumbaicabservices.com"
    ].join("\n");

    setStatus("");

    window.location.href =
      `https://wa.me/${WHATSAPP_NUMBER}?text=` +
      encodeURIComponent(whatsappMessage);
  };

  const fieldProps = (name) => ({
    name,
    value: formData[name],
    onChange: handleChange
  });

  return (
    <main className="pmce-page">

      <section className="pmce-hero">

        <div className="pmce-container">

          <div className="pmce-hero-grid">

            <div className="pmce-hero-content">

              <span className="pmce-eyebrow">
                <i className="fas fa-taxi" aria-hidden="true" />
                YOUR JOURNEY. YOUR COMFORT. YOUR CHOICE.
              </span>

              <h1>
                Plan Your Journey.
                <span>Request Your Cab.</span>
              </h1>

              <p>
                Make your next journey convenient with Pune Mumbai
                Cab Service. Request personalized travel quotations
                for Pune Mumbai cab transfers, airport pickup and
                drop, corporate transportation, one-way journeys
                and outstation car rentals.
              </p>

              <div className="pmce-hero-tags">

                <span>
                  <i className="fas fa-route" />
                  Intercity Cabs
                </span>

                <span>
                  <i className="fas fa-plane" />
                  Airport Transfers
                </span>

                <span>
                  <i className="fas fa-car-side" />
                  Outstation Travel
                </span>

              </div>

              <div className="pmce-breadcrumb">

                <a href="/">
                  <i className="fas fa-home" />
                  Home
                </a>

                <i className="fas fa-angle-right" />

                <strong>Cab Enquiry</strong>

              </div>

            </div>

            <div className="pmce-hero-contact">

              <div className="pmce-hero-contact-icon">
                <i className="fas fa-headset" />
              </div>

              <span>NEED TRAVEL ASSISTANCE?</span>

              <h3>Connect With Our Booking Team</h3>

              <a
                href={contact.phoneLink}
                className="pmce-hero-phone"
              >
                {contact.phone}
              </a>

              <div className="pmce-hero-contact-actions">

                <a href={contact.phoneLink}>
                  <i className="fas fa-phone-alt" />
                  Call Now
                </a>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-whatsapp" />
                  WhatsApp
                </a>

              </div>

            </div>

          </div>

        </div>

      </section>

      <section className="pmce-enquiry-section">

        <div className="pmce-container">

          <div className="pmce-section-heading">

            <span>
              <i className="fas fa-map-marked-alt" />
              START PLANNING YOUR NEXT RIDE
            </span>

            <h2>
              Get Your Personalized
              <strong> Travel Quotation</strong>
            </h2>

            <div className="pmce-heading-line" />

            <p>
              Share your pickup location, destination, preferred
              vehicle and travel schedule. Our booking team will
              assist you with suitable transportation options
              according to your journey requirements.
            </p>

          </div>

          <div className="pmce-main-grid">

            <aside className="pmce-sidebar">

              <div className="pmce-sidebar-brand">

                <div className="pmce-logo">
                  <img
                    src="/images/logo.jpg"
                    alt="Pune Mumbai Cab Service Logo"
                  />
                </div>

                <span>YOUR INTERCITY TRAVEL PARTNER</span>

                <h2>
                  Connecting Cities.
                  <strong> Simplifying Journeys.</strong>
                </h2>

                <p>
                  From everyday Pune Mumbai travel to airport
                  transfers and long-distance journeys, explore
                  transportation options tailored to your needs.
                </p>

              </div>

              <div className="pmce-benefits">

                {travelBenefits.map((benefit) => (

                  <div
                    className="pmce-benefit"
                    key={benefit.title}
                  >

                    <div className="pmce-benefit-icon">

                      <i
                        className={benefit.icon}
                        aria-hidden="true"
                      />

                    </div>

                    <div className="pmce-benefit-content">

                      <h3>{benefit.title}</h3>

                      <p>{benefit.description}</p>

                    </div>

                  </div>

                ))}

              </div>

              <div className="pmce-contact-heading">

                <i className="fas fa-address-card" />

                Booking Assistance

              </div>

              <div className="pmce-contact-list">

                <a href={contact.phoneLink}>

                  <div className="pmce-contact-icon">
                    <i className="fas fa-phone-alt" />
                  </div>

                  <div>
                    <span>CONTACT NUMBER</span>
                    <strong>{contact.phone}</strong>
                  </div>

                </a>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >

                  <div className="pmce-contact-icon">
                    <i className="fab fa-whatsapp" />
                  </div>

                  <div>
                    <span>WHATSAPP BOOKING</span>
                    <strong>{contact.phone}</strong>
                  </div>

                </a>

                <a href={`mailto:${contact.email}`}>

                  <div className="pmce-contact-icon">
                    <i className="fas fa-envelope" />
                  </div>

                  <div>
                    <span>EMAIL ADDRESS</span>
                    <strong>{contact.email}</strong>
                  </div>

                </a>

                <a
                  href={contact.website}
                  target="_blank"
                  rel="noopener noreferrer"
                >

                  <div className="pmce-contact-icon">
                    <i className="fas fa-globe" />
                  </div>

                  <div>
                    <span>OFFICIAL WEBSITE</span>
                    <strong>{contact.websiteName}</strong>
                  </div>

                </a>

              </div>

              <div className="pmce-office">

                <div className="pmce-office-icon">
                  <i className="fas fa-map-marker-alt" />
                </div>

                <div>

                  <span>OUR BHUGAON OFFICE</span>

                  <strong>{contact.name}</strong>

                  <address>
                    Office No. 2, Ingale Nagar,
                    <br />
                    Shree Ganesh Heights,
                    <br />
                    Behind Daulat Petrol Pump,
                    <br />
                    Bhugaon, Pune, Maharashtra - 412115.
                  </address>

                  <a
                    href={
                      "https://www.google.com/maps/search/?api=1&query=" +
                      encodeURIComponent(contact.address)
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get Directions
                    <i className="fas fa-arrow-right" />
                  </a>

                </div>

              </div>

            </aside>

            <div className="pmce-form-card">

              <div className="pmce-form-header">

                <div className="pmce-form-header-icon">
                  <i className="fas fa-calendar-check" />
                </div>

                <div>

                  <span>ONLINE CAB BOOKING ENQUIRY</span>

                  <h2>Reserve Your Next Journey</h2>

                  <p>
                    Enter your travel requirements and request
                    a personalized cab quotation through WhatsApp.
                  </p>

                </div>

              </div>

              <form
                className="pmce-form"
                onSubmit={handleSubmit}
              >

                <GroupHeading
                  number="01"
                  icon="fas fa-user"
                  title="Personal Information"
                  description="Tell us your contact details"
                />

                <div className="pmce-form-grid">

                  <FormField
                    {...fieldProps("fullname")}
                    label="Full Name"
                    icon="fas fa-user"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    maxLength={100}
                    required
                  />

                  <FormField
                    {...fieldProps("phone")}
                    label="Mobile Number"
                    icon="fas fa-phone-alt"
                    type="tel"
                    placeholder="10-digit mobile number"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    pattern="[6-9][0-9]{9}"
                    maxLength={10}
                    required
                  />

                  <FormField
                    {...fieldProps("email")}
                    label="Email Address"
                    icon="fas fa-envelope"
                    type="email"
                    placeholder="Enter your email address"
                    autoComplete="email"
                    maxLength={150}
                  />

                  <FormField
                    {...fieldProps("passengers")}
                    label="Number of Passengers"
                    icon="fas fa-users"
                    required
                  >

                    {passengerOptions.map((option) => (

                      <option
                        key={option}
                        value={option}
                      >
                        {option.replace("-", " - ")} Passengers
                      </option>

                    ))}

                  </FormField>

                </div>

                <GroupHeading
                  number="02"
                  icon="fas fa-car-side"
                  title="Vehicle & Trip Selection"
                  description="Choose your preferred travel option"
                />

                <div className="pmce-form-grid">

                  <FormField
                    {...fieldProps("vehicle")}
                    label="Preferred Vehicle"
                    icon="fas fa-car"
                    required
                  >

                    <option value="">
                      Select Your Vehicle
                    </option>

                    {vehicleGroups.map((group) => (

                      <optgroup
                        key={group.label}
                        label={group.label}
                      >

                        {group.vehicles.map((vehicle) => (

                          <option
                            key={vehicle}
                            value={vehicle}
                          >
                            {vehicle}
                          </option>

                        ))}

                      </optgroup>

                    ))}

                  </FormField>

                  <FormField
                    {...fieldProps("triptype")}
                    label="Trip Type"
                    icon="fas fa-route"
                    required
                  >

                    {tripTypes.map((type) => (

                      <option
                        key={type}
                        value={type}
                      >
                        {type}
                      </option>

                    ))}

                  </FormField>

                </div>

                <GroupHeading
                  number="03"
                  icon="fas fa-map-marked-alt"
                  title="Journey Information"
                  description="Pickup, destination and travel schedule"
                />

                <div className="pmce-form-grid">

                  <FormField
                    {...fieldProps("pickup")}
                    label="Pickup Location"
                    icon="fas fa-map-marker-alt"
                    placeholder="Enter pickup location"
                    maxLength={200}
                    required
                  />

                  <FormField
                    {...fieldProps("drop")}
                    label="Drop Location"
                    icon="fas fa-map-marker-alt"
                    placeholder="Enter drop location"
                    maxLength={200}
                    required
                  />

                  <FormField
                    {...fieldProps("date")}
                    label="Pickup Date"
                    icon="fas fa-calendar-alt"
                    type="date"
                    min={getTodayLocal()}
                    required
                  />

                  <FormField
                    {...fieldProps("time")}
                    label="Pickup Time"
                    icon="fas fa-clock"
                    type="time"
                    required
                  />

                  {isRoundTrip && (

                    <FormField
                      {...fieldProps("returnDate")}
                      label="Return Date"
                      icon="fas fa-calendar-check"
                      type="date"
                      min={
                        formData.date ||
                        getTodayLocal()
                      }
                      required
                    />

                  )}

                </div>

                <GroupHeading
                  number="04"
                  icon="fas fa-comment-dots"
                  title="Additional Requirements"
                  description="Tell us about your travel preferences"
                />

                <div className="pmce-field">

                  <label htmlFor="pmce-message">
                    Message / Special Requirements
                  </label>

                  <textarea
                    id="pmce-message"
                    name="message"
                    rows={5}
                    placeholder="Share your luggage details, airport terminal, flight number, additional stops, return schedule or other special travel requirements..."
                    value={formData.message}
                    onChange={handleChange}
                    maxLength={2000}
                  />

                  <span className="pmce-character-count">
                    {formData.message.length} / 2000
                  </span>

                </div>

                <div className="pmce-consent">

                  <input
                    id="pmce-consent"
                    type="checkbox"
                    required
                  />

                  <label htmlFor="pmce-consent">
                    I agree to share my contact information and
                    journey details with Pune Mumbai Cab Service
                    through WhatsApp for booking-related
                    communication.
                  </label>

                </div>

                {status && (

                  <div
                    className="pmce-error"
                    role="alert"
                  >

                    <i className="fas fa-exclamation-circle" />

                    {status}

                  </div>

                )}

                <div className="pmce-submit-area">

                  <button
                    type="submit"
                    className="pmce-submit-btn"
                  >

                    <i className="fab fa-whatsapp" />

                    <span>
                      Send Enquiry on WhatsApp
                    </span>

                    <i className="fas fa-arrow-right" />

                  </button>

                  <p className="pmce-submit-note">

                    <i className="fas fa-info-circle" />

                    <span>
                      WhatsApp will open with your complete
                      journey information. Review your details
                      and press Send. Vehicle availability,
                      rental charges and reservations are
                      subject to confirmation by Pune Mumbai
                      Cab Service.
                    </span>

                  </p>

                  <div className="pmce-direct-call">

                    <span>Prefer to speak with our team?</span>

                    <a href={contact.phoneLink}>
                      <i className="fas fa-phone-alt" />
                      {contact.phone}
                    </a>

                  </div>

                </div>

              </form>

            </div>

          </div>

          <div className="pmce-network">

            <div className="pmce-network-heading">

              <div className="pmce-network-icon">
                <i className="fas fa-map-marked-alt" />
              </div>

              <div>

                <span>EXPLORE OUR TRAVEL NETWORK</span>

                <h3>Popular Travel Destinations</h3>

                <p>
                  Intercity, Airport & Outstation Cab Enquiries
                </p>

              </div>

            </div>

            <div className="pmce-destinations">

              {destinations.map((city) => (

                <span key={city}>
                  <i className="fas fa-map-marker-alt" />
                  {city}
                </span>

              ))}

            </div>

          </div>

        </div>

      </section>

      <section className="pmce-bottom-section">

        <div className="pmce-container pmce-bottom-inner">

          <div className="pmce-bottom-icon">
            <i className="fas fa-car-side" />
          </div>

          <div className="pmce-bottom-content">

            <span>YOUR NEXT JOURNEY STARTS HERE</span>

            <h2>Ready to Travel Between Pune & Mumbai?</h2>

            <p>
              Connect with our booking team for personalized
              cab quotations, airport transfers and outstation
              travel requirements.
            </p>

          </div>

          <div className="pmce-bottom-actions">

            <a href={contact.phoneLink}>
              <i className="fas fa-phone-alt" />
              Call Now
            </a>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-whatsapp" />
              WhatsApp
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}
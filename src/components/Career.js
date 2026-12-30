import React, { useState, useRef } from "react";
import "./Career.css";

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

const initialFormData = {
  fullname: "",
  phone: "",
  email: "",
  position: "",
  experience: "",
  location: "",
  license: "",
  message: ""
};

const openings = [
  {
    icon: "fas fa-car-side",
    title: "Professional Cab Driver",
    position: "Cab Driver",
    category: "DRIVING PROFESSIONALS",
    description:
      "Explore professional driving opportunities for Pune to Mumbai cab services, Mumbai to Pune transfers, airport pickups, corporate journeys and outstation transportation."
  },
  {
    icon: "fas fa-route",
    title: "Travel Operations Executive",
    position: "Operations Executive",
    category: "TRAVEL MANAGEMENT",
    description:
      "Contribute your skills in cab scheduling, driver coordination, vehicle allocation, route management and intercity transportation operations."
  },
  {
    icon: "fas fa-headset",
    title: "Booking & Customer Support",
    position: "Customer Support",
    category: "CUSTOMER RELATIONS",
    description:
      "Explore opportunities in online cab reservations, customer communication, travel quotations, airport transfer bookings and passenger assistance."
  },
  {
    icon: "fas fa-handshake",
    title: "Cab & Fleet Partnership",
    position: "Fleet Partner",
    category: "BUSINESS COLLABORATION",
    description:
      "Independent cab operators, vehicle owners and travel companies can connect with our team to explore transportation partnerships across Pune and Mumbai."
  },
  {
    icon: "fas fa-chart-line",
    title: "Sales & Digital Marketing",
    position: "Digital Marketing",
    category: "BUSINESS DEVELOPMENT",
    description:
      "Share your experience in travel promotions, digital marketing, corporate client acquisition, social media management and online business development."
  },
  {
    icon: "fas fa-user-plus",
    title: "Other Career Opportunities",
    position: "Other Opportunity",
    category: "EXPLORE YOUR POTENTIAL",
    description:
      "Have a different professional background or valuable industry skills? Introduce yourself and explore suitable opportunities with Pune Mumbai Cab Service."
  }
];

const experienceOptions = [
  "Fresher",
  "Less than 1 Year",
  "1-2 Years",
  "3-5 Years",
  "5-10 Years",
  "10+ Years"
];

const licenseOptions = [
  "Valid LMV Driving Licence",
  "Commercial Driving Licence",
  "Heavy Vehicle Driving Licence",
  "No Driving Licence",
  "Not Applicable"
];

const benefits = [
  {
    icon: "fas fa-road",
    title: "Intercity Travel Network",
    description:
      "Explore transportation opportunities connecting Pune, Mumbai, Navi Mumbai and major destinations across Maharashtra."
  },
  {
    icon: "fas fa-plane-departure",
    title: "Airport Transportation",
    description:
      "Share your experience in professional airport pickup and drop services, passenger assistance and scheduled transfers."
  },
  {
    icon: "fas fa-users",
    title: "Diverse Professional Roles",
    description:
      "Discover opportunities in driving, customer service, travel operations, sales and business development."
  },
  {
    icon: "fas fa-handshake",
    title: "Fleet Collaboration",
    description:
      "Connect with our team to discuss potential business partnerships for sedan, SUV and premium cab transportation."
  }
];

export default function Career() {
  const [formData, setFormData] = useState(initialFormData);
  const [errorMessage, setErrorMessage] = useState("");

  const formRef = useRef(null);
  const nameRef = useRef(null);
  const openingsRef = useRef(null);

  const handleChange = (event) => {
    const { name, value } = event.target;

    const updatedValue =
      name === "phone"
        ? value.replace(/\D/g, "").slice(0, 10)
        : value;

    setFormData((previous) => ({
      ...previous,
      [name]: updatedValue,
      ...(name === "position" && value !== "Cab Driver"
        ? { license: "" }
        : {})
    }));

    setErrorMessage("");
  };

  const handleApply = (position) => {
    setFormData((previous) => ({
      ...previous,
      position,
      license:
        position === "Cab Driver"
          ? previous.license
          : ""
    }));

    setErrorMessage("");

    formRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    nameRef.current?.focus({
      preventScroll: true
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const phone = formData.phone.replace(/\D/g, "");

    if (!formData.fullname.trim()) {
      setErrorMessage("Please enter your full name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setErrorMessage(
        "Please enter a valid 10-digit Indian mobile number."
      );
      return;
    }

    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email.trim()
      )
    ) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (!formData.position) {
      setErrorMessage("Please select your preferred position.");
      return;
    }

    if (!formData.experience) {
      setErrorMessage("Please select your work experience.");
      return;
    }

    if (!formData.location.trim()) {
      setErrorMessage("Please enter your current location.");
      return;
    }

    if (
      formData.position === "Cab Driver" &&
      !formData.license
    ) {
      setErrorMessage(
        "Please select your driving licence status."
      );
      return;
    }

    setErrorMessage("");

    const whatsappMessage = [
      "🚘 *NEW CAREER APPLICATION*",
      "*PUNE MUMBAI CAB SERVICE*",
      "",
      "👤 *PERSONAL INFORMATION*",
      `Full Name: ${formData.fullname.trim()}`,
      `Mobile Number: +91 ${phone}`,
      `Email Address: ${formData.email.trim() || "Not Provided"}`,
      `Current Location: ${formData.location.trim()}`,
      "",
      "💼 *PROFESSIONAL INFORMATION*",
      `Applying For: ${formData.position}`,
      `Work Experience: ${formData.experience}`,
      `Driving Licence: ${
        formData.position === "Cab Driver"
          ? formData.license
          : "Not Applicable"
      }`,
      "",
      "📝 *ADDITIONAL INFORMATION*",
      formData.message.trim() || "Not Provided",
      "",
      "I am interested in career or business partnership opportunities with Pune Mumbai Cab Service.",
      "",
      "Please review my profile and contact me if a suitable opportunity is available.",
      "",
      "Thank you!"
    ].join("\n");

    const whatsappUrl =
      `https://wa.me/${contact.whatsapp}?text=` +
      encodeURIComponent(whatsappMessage);

    window.location.href = whatsappUrl;
  };

  return (
    <main className="pmc-career-page">

 <section className="page-header">
      <div
        className="page-header__bg"
        style={{
          backgroundImage: "url(/images/page-header-bg.jpeg)",
        }}
      ></div>
      <div className="container">
        <div className="page-header__inner">
          <h3>Career</h3>
        </div>
      </div>
    </section>

      <section
        className="pmc-openings-section"
        ref={openingsRef}
        id="career-opportunities"
      >

        <div className="pmc-career-container">

          <div className="pmc-section-heading">

            <span>
              <i className="fas fa-users" aria-hidden="true" />
              FIND YOUR NEXT OPPORTUNITY
            </span>

            <h2>
              Career & <strong>Business Partnerships</strong>
            </h2>

            <div className="pmc-heading-line" />

            <p>
              Discover professional categories that match your
              experience, interests and ambitions. Share your
              profile with Pune Mumbai Cab Service for suitable
              career or business opportunities.
            </p>

          </div>

          <div className="pmc-jobs-grid">

            {openings.map((job, index) => (

              <article
                className={`pmc-job-card pmc-job-style-${index % 3}`}
                key={job.position}
              >

                <div className="pmc-job-top">

                  <div className="pmc-job-icon">
                    <i className={job.icon} aria-hidden="true" />
                  </div>

                  <span className="pmc-job-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                </div>

                <span className="pmc-job-category">
                  {job.category}
                </span>

                <h3>{job.title}</h3>

                <div className="pmc-job-line" />

                <p>{job.description}</p>

                <button
                  type="button"
                  className="pmc-job-btn"
                  onClick={() => handleApply(job.position)}
                >
                  {job.position === "Fleet Partner"
                    ? "Become a Partner"
                    : "Apply Now"}

                  <i className="fas fa-arrow-right" aria-hidden="true" />

                </button>

              </article>

            ))}

          </div>

          <div className="pmc-openings-note">

            <i className="fas fa-info-circle" aria-hidden="true" />

            <p>
              These categories are open for career and partnership
              enquiries. Actual opportunities depend on current
              business requirements, eligibility and availability.
            </p>

          </div>

        </div>

      </section>

      <section
        className="pmc-application-section"
        id="career-application"
        ref={formRef}
      >

        <div className="pmc-career-container">

          <div className="pmc-application-grid">

            <div className="pmc-career-info">

              <span className="pmc-info-label">
                YOUR SKILLS. YOUR NEXT DESTINATION.
              </span>

              <h2>
                Build Your Future
                <span> With Our Travel Network.</span>
              </h2>

              <p className="pmc-info-description">
                Whether you are a professional driver, travel
                operations executive, customer service professional
                or vehicle owner, Pune Mumbai Cab Service welcomes
                your interest in passenger transportation and
                business collaboration.
              </p>

              <div className="pmc-benefits">

                {benefits.map((benefit) => (

                  <div
                    className="pmc-benefit"
                    key={benefit.title}
                  >

                    <div className="pmc-benefit-icon">
                      <i
                        className={benefit.icon}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="pmc-benefit-content">

                      <h4>{benefit.title}</h4>

                      <p>{benefit.description}</p>

                    </div>

                  </div>

                ))}

              </div>

              <div className="pmc-contact-heading">

                <i className="fas fa-address-card" aria-hidden="true" />

                Contact Our Career Team

              </div>

              <div className="pmc-contact-list">

                <a
                  href={contact.phoneLink}
                  className="pmc-contact-item"
                >

                  <div className="pmc-contact-icon">
                    <i className="fas fa-phone-alt" aria-hidden="true" />
                  </div>

                  <div>
                    <span>MOBILE NUMBER</span>
                    <strong>{contact.phone}</strong>
                  </div>

                </a>

                <a
                  href={`https://wa.me/${contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pmc-contact-item"
                >

                  <div className="pmc-contact-icon">
                    <i className="fab fa-whatsapp" aria-hidden="true" />
                  </div>

                  <div>
                    <span>WHATSAPP NUMBER</span>
                    <strong>{contact.phone}</strong>
                  </div>

                </a>

                <a
                  href={`mailto:${contact.email}`}
                  className="pmc-contact-item"
                >

                  <div className="pmc-contact-icon">
                    <i className="fas fa-envelope" aria-hidden="true" />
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
                  className="pmc-contact-item"
                >

                  <div className="pmc-contact-icon">
                    <i className="fas fa-globe" aria-hidden="true" />
                  </div>

                  <div>
                    <span>OFFICIAL WEBSITE</span>
                    <strong>{contact.websiteName}</strong>
                  </div>

                </a>

              </div>

              <div className="pmc-office-card">

                <div className="pmc-office-icon">
                  <i
                    className="fas fa-map-marker-alt"
                    aria-hidden="true"
                  />
                </div>

                <div>

                  <span>VISIT OUR BHUGAON OFFICE</span>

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

                  <a
                    href={
                      "https://www.google.com/maps/search/?api=1&query=" +
                      encodeURIComponent(contact.address)
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pmc-map-link"
                  >
                    <i className="fas fa-map-marked-alt" aria-hidden="true" />
                    Find Office Location
                  </a>

                </div>

              </div>

            </div>

            <div className="pmc-form-panel">

              <div className="pmc-form-heading">

                <div className="pmc-form-heading-icon">
                  <i className="fas fa-file-signature" aria-hidden="true" />
                </div>

                <span>CAREER & PARTNERSHIP APPLICATION</span>

                <h2>Introduce Yourself</h2>

                <p>
                  Complete the application below and share your
                  professional profile directly with our team
                  through WhatsApp.
                </p>

              </div>

              <form
                className="pmc-career-form"
                onSubmit={handleSubmit}
              >

                <div className="pmc-form-section-label">
                  <i className="fas fa-user" aria-hidden="true" />
                  Personal Information
                </div>

                <div className="pmc-form-grid">

                  <div className="pmc-field">

                    <label htmlFor="pmc-fullname">
                      Full Name *
                    </label>

                    <input
                      id="pmc-fullname"
                      ref={nameRef}
                      type="text"
                      name="fullname"
                      placeholder="Enter your full name"
                      value={formData.fullname}
                      onChange={handleChange}
                      autoComplete="name"
                      maxLength={100}
                      required
                    />

                  </div>

                  <div className="pmc-field">

                    <label htmlFor="pmc-phone">
                      Mobile Number *
                    </label>

                    <div className="pmc-phone-field">

                      <span>+91</span>

                      <input
                        id="pmc-phone"
                        type="tel"
                        name="phone"
                        placeholder="10-digit number"
                        value={formData.phone}
                        onChange={handleChange}
                        inputMode="numeric"
                        pattern="[6-9][0-9]{9}"
                        maxLength={10}
                        autoComplete="tel-national"
                        required
                      />

                    </div>

                  </div>

                  <div className="pmc-field">

                    <label htmlFor="pmc-email">
                      Email Address
                    </label>

                    <input
                      id="pmc-email"
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      maxLength={150}
                    />

                  </div>

                  <div className="pmc-field">

                    <label htmlFor="pmc-location">
                      Current Location *
                    </label>

                    <input
                      id="pmc-location"
                      type="text"
                      name="location"
                      placeholder="e.g. Bhugaon, Pune"
                      value={formData.location}
                      onChange={handleChange}
                      maxLength={150}
                      required
                    />

                  </div>

                </div>

                <div className="pmc-form-section-label">
                  <i className="fas fa-briefcase" aria-hidden="true" />
                  Professional Information
                </div>

                <div className="pmc-form-grid">

                  <div className="pmc-field">

                    <label htmlFor="pmc-position">
                      Applying For *
                    </label>

                    <select
                      id="pmc-position"
                      name="position"
                      value={formData.position}
                      onChange={handleChange}
                      required
                    >

                      <option value="">
                        Select Position
                      </option>

                      {openings.map((job) => (

                        <option
                          key={job.position}
                          value={job.position}
                        >
                          {job.position}
                        </option>

                      ))}

                    </select>

                  </div>

                  <div className="pmc-field">

                    <label htmlFor="pmc-experience">
                      Work Experience *
                    </label>

                    <select
                      id="pmc-experience"
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      required
                    >

                      <option value="">
                        Select Experience
                      </option>

                      {experienceOptions.map((experience) => (

                        <option
                          key={experience}
                          value={experience}
                        >
                          {experience}
                        </option>

                      ))}

                    </select>

                  </div>

                  {formData.position === "Cab Driver" && (

                    <div className="pmc-field pmc-full-width">

                      <label htmlFor="pmc-license">
                        Driving Licence Status *
                      </label>

                      <select
                        id="pmc-license"
                        name="license"
                        value={formData.license}
                        onChange={handleChange}
                        required
                      >

                        <option value="">
                          Select Driving Licence Status
                        </option>

                        {licenseOptions.map((license) => (

                          <option
                            key={license}
                            value={license}
                          >
                            {license}
                          </option>

                        ))}

                      </select>

                    </div>

                  )}

                  <div className="pmc-field pmc-full-width">

                    <label htmlFor="pmc-message">
                      Skills & Additional Information
                    </label>

                    <textarea
                      id="pmc-message"
                      name="message"
                      rows={6}
                      placeholder="Tell us about your professional experience, driving skills, previous employment or fleet partnership requirements..."
                      value={formData.message}
                      onChange={handleChange}
                      maxLength={2000}
                    />

                    <span className="pmc-character-count">
                      {formData.message.length} / 2000
                    </span>

                  </div>

                </div>

                <div className="pmc-consent">

                  <input
                    type="checkbox"
                    id="pmc-consent"
                    required
                  />

                  <label htmlFor="pmc-consent">
                    I agree to share my application details with
                    Pune Mumbai Cab Service through WhatsApp
                    for career or partnership-related communication.
                  </label>

                </div>

                {errorMessage && (

                  <div
                    className="pmc-error-message"
                    role="alert"
                  >

                    <i
                      className="fas fa-exclamation-circle"
                      aria-hidden="true"
                    />

                    {errorMessage}

                  </div>

                )}

                <button
                  type="submit"
                  className="pmc-submit-btn"
                >

                  <i className="fab fa-whatsapp" aria-hidden="true" />

                  <span>
                    Send Application on WhatsApp
                  </span>

                  <i className="fas fa-arrow-right" aria-hidden="true" />

                </button>

                <p className="pmc-form-note">

                  <i className="fas fa-info-circle" aria-hidden="true" />

                  WhatsApp will open with your application details.
                  Review the information and press Send to submit
                  your application to our team.

                </p>

                <div className="pmc-form-email">

                  <i className="fas fa-envelope" aria-hidden="true" />

                  Prefer to share your resume by email?

                  <a
                    href={
                      `mailto:${contact.email}?subject=` +
                      encodeURIComponent(
                        "Career Application - Pune Mumbai Cab Service"
                      )
                    }
                  >
                    Email Your Resume
                  </a>

                </div>

              </form>

            </div>

          </div>

        </div>

      </section>

      <section className="pmc-career-footer">

        <div className="pmc-career-container pmc-footer-inner">

          <div className="pmc-footer-icon">
            <i className="fas fa-handshake" aria-hidden="true" />
          </div>

          <div className="pmc-footer-content">

            <span>LET'S BUILD THE FUTURE TOGETHER</span>

            <h2>
              Your Next Destination Starts Here.
            </h2>

            <p>
              Connect with Pune Mumbai Cab Service for professional
              driving enquiries, travel industry opportunities
              and potential fleet partnerships.
            </p>

          </div>

          <div className="pmc-footer-actions">

            <a href={contact.phoneLink}>

              <i className="fas fa-phone-alt" aria-hidden="true" />

              Call Now

            </a>

            <a href={`mailto:${contact.email}`}>

              <i className="fas fa-envelope" aria-hidden="true" />

              Email Us

            </a>

          </div>

        </div>

      </section>

    </main>
  );
}
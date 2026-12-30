import React, { useState, useId } from "react";
import "./FAQSection.css";

const faqs = [
  {
    question: "How can I book a cab with Pune Mumbai Cab Services?",
    answer:
      "You can book a cab with Pune Mumbai Cab Services by calling +91 9850922035, contacting us through WhatsApp or submitting an online enquiry at www.punemumbaicabservices.com. Share your pickup location, drop location, journey date, pickup time and preferred vehicle to receive booking assistance.",
  },
  {
    question: "Do you provide daily Pune to Mumbai and Mumbai to Pune cabs?",
    answer:
      "Pune Mumbai Cab Services offers daily intercity cab booking options between Pune and Mumbai for business travellers, families, airport passengers and personal journeys. Customers can enquire about one-way cab services, round-trip taxis and customized pickup and drop arrangements.",
  },
  {
    question: "What is the Pune to Mumbai Airport cab fare?",
    answer:
      "Our listed Pune to Mumbai Airport one-way cab fares are ₹2,700 for Swift Dzire, ₹3,500 for Maruti Ertiga, ₹4,000 for Kia Carens and ₹6,000 for Toyota Innova Crysta. Please confirm vehicle availability, applicable additional charges and final booking fare with our team.",
  },
  {
    question: "What is the Pune to Navi Mumbai Airport cab fare?",
    answer:
      "Pune to Navi Mumbai Airport cab fares start from ₹2,500 for Swift Dzire. Maruti Ertiga is listed at ₹3,300, Kia Carens at ₹3,800 and Innova Crysta at ₹5,500. Contact Pune Mumbai Cab Services for booking confirmation and final payable charges.",
  },
  {
    question: "Can I book a Mumbai Airport to Pune one-way cab?",
    answer:
      "Yes, Pune Mumbai Cab Services provides Mumbai Airport to Pune one-way cab booking options. You can enquire about pickup from Terminal 1 or Terminal 2 of Mumbai Airport and doorstep drop at your preferred destination in Pune or Pimpri Chinchwad.",
  },
  {
    question: "Do you provide Navi Mumbai International Airport to Pune cabs?",
    answer:
      "Yes, customers can enquire about Navi Mumbai International Airport to Pune cab services with suitable sedan, MPV and premium vehicle options. Share your flight details, arrival time, passenger count and Pune drop location to arrange your airport transfer.",
  },
  {
    question: "Which vehicles are available with Pune Mumbai Cab Services?",
    answer:
      "Our fleet options include Swift Dzire, Maruti Ertiga, Toyota Rumion, Kia Carens, Toyota Innova, Toyota Innova Crysta, Force Urbania, Tempo Traveller and Mini Bus. Vehicle allocation depends on availability, passenger count, luggage requirements and travel preferences.",
  },
  {
    question: "Can I book a cab from my doorstep in Pune or Mumbai?",
    answer:
      "Pune Mumbai Cab Services accepts doorstep pickup and drop enquiries from residential areas, hotels, corporate offices, railway stations and airports across Pune, Pimpri Chinchwad, Mumbai, Thane, Navi Mumbai and Panvel. Share your exact address while booking to confirm pickup availability.",
  },
  {
    question: "Are toll charges and parking included in the cab fare?",
    answer:
      "Cab charges depend on the selected vehicle, travel route and booking requirements. Toll charges, airport parking, waiting charges, additional stops and other applicable expenses should be confirmed with our booking team before finalizing your journey.",
  },
  {
    question: "Can I book a Pune Mumbai cab for corporate travel?",
    answer:
      "Pune Mumbai Cab Services accepts corporate cab booking enquiries for business meetings, executive airport transfers, office transportation, employee travel and regular Pune Mumbai journeys. Contact our team to discuss daily, monthly or customized corporate transportation requirements.",
  },
  {
    question: "Can I book an early morning or late-night airport cab?",
    answer:
      "Customers can enquire about early morning, late-night and scheduled airport cab services between Pune, Mumbai Airport and Navi Mumbai Airport. Advance booking is recommended to confirm vehicle availability according to your flight schedule and preferred pickup time.",
  },
  {
    question: "How can I get the latest cab rate card and vehicle photos?",
    answer:
      "Contact Pune Mumbai Cab Services on +91 9850922035 or email booking@punemumbaicabservices.com to request the latest cab rate card, available vehicle photographs, airport transfer fares and customized travel quotations. You can also explore our fleet and packages pages for more information.",
  },
];

const travelHighlights = [
  {
    id: 1,
    icon: "fa-solid fa-plane-departure",
    title: "Airport",
    subtitle: "Pickup & Drop Services",
    theme: "brown",
  },
  {
    id: 2,
    icon: "fa-solid fa-car-side",
    title: "Multiple",
    subtitle: "Premium Vehicle Options",
    theme: "orange",
  },
  {
    id: 3,
    icon: "fa-solid fa-map-location-dot",
    title: "Daily",
    subtitle: "Pune Mumbai Cabs",
    theme: "navy",
  },
  {
    id: 4,
    icon: "fa-solid fa-route",
    title: "Flexible",
    subtitle: "One Way & Round Trips",
    theme: "gold",
  },
];

const FAQSection = () => {
  const [activeFAQ, setActiveFAQ] = useState(0);
  const faqId = useId();

  const toggleFAQ = (index) => {
    setActiveFAQ((previous) =>
      previous === index ? null : index
    );
  };

  const whatsappMessage = encodeURIComponent(
    "Hello Pune Mumbai Cab Services Team,\n\n" +
      "I would like to enquire about cab booking for my upcoming journey.\n\n" +
      "Please share the available vehicles, Pune Mumbai cab rate card, " +
      "airport transfer fares, vehicle photos and booking details.\n\n" +
      "Pickup Location:\n" +
      "Drop Location:\n" +
      "Journey Date:\n" +
      "Pickup Time:\n" +
      "Number of Passengers:\n" +
      "Preferred Vehicle:\n\n" +
      "Thank you!"
  );

  return (
    <section className="ysc-faq-section">
      <div className="container">
        <div
          className="ysc-faq-heading"
          data-aos="fade-down"
        >
          <span className="ysc-faq-eyebrow">
            <i className="fa-solid fa-circle-question"></i>
            YOUR QUESTIONS, OUR ANSWERS
          </span>

          <h2>
            Frequently Asked <span>Questions</span>
          </h2>

          <div className="ysc-faq-heading-line">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            Find answers to your questions about Pune Mumbai
            cab booking, Mumbai Airport transfers, Navi Mumbai
            Airport cabs, daily taxi services, one-way fares
            and premium car rental services with Pune Mumbai
            Cab Services.
          </p>
        </div>

        <div className="row g-4 align-items-start">
          <div className="col-12 col-lg-7">
            <div className="ysc-faq-accordion">
              {faqs.map((faq, index) => {
                const isActive = activeFAQ === index;

                return (
                  <article
                    className={`ysc-faq-card ${
                      isActive ? "ysc-faq-active" : ""
                    }`}
                    key={index}
                  >
                    <h3 className="ysc-faq-question">
                      <button
                        type="button"
                        id={`${faqId}-question-${index}`}
                        className="ysc-faq-button"
                        onClick={() => toggleFAQ(index)}
                        aria-expanded={isActive}
                        aria-controls={`${faqId}-answer-${index}`}
                      >
                        <span className="ysc-faq-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="ysc-faq-question-text">
                          {faq.question}
                        </span>

                        <span className="ysc-faq-toggle-icon">
                          <i
                            className={
                              isActive
                                ? "fa-solid fa-minus"
                                : "fa-solid fa-plus"
                            }
                            aria-hidden="true"
                          ></i>
                        </span>
                      </button>
                    </h3>

                    <div
                      id={`${faqId}-answer-${index}`}
                      className="ysc-faq-answer-wrapper"
                      role="region"
                      aria-labelledby={`${faqId}-question-${index}`}
                      hidden={!isActive}
                    >
                      <div className="ysc-faq-answer">
                        <span className="ysc-faq-answer-icon">
                          <i className="fa-solid fa-comment-dots"></i>
                        </span>

                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="col-12 col-lg-5">
            <div className="ysc-faq-sidebar">
              <div className="ysc-faq-intro">
                <div className="ysc-faq-intro-icon">
                  <i className="fa-solid fa-headset"></i>
                </div>

                <span className="ysc-faq-intro-label">
                  CONNECTING PUNE & MUMBAI
                </span>

                <h3>
                  Comfortable Journeys,{" "}
                  <span>Convenient Cab Bookings</span>
                </h3>

                <p>
                  Whether you are travelling from Pune to
                  Mumbai, returning from Mumbai to Pune,
                  catching a flight at Mumbai Airport or
                  planning a Navi Mumbai Airport transfer,
                  Pune Mumbai Cab Services helps you select
                  suitable transportation for your journey.
                </p>

                <p>
                  Explore our sedan, MPV and premium cab
                  options for daily travel, airport pickup
                  and drop, corporate transportation,
                  family journeys and personalized one-way
                  or round-trip bookings.
                </p>

                <div className="ysc-faq-intro-brand">
                  <i className="fa-solid fa-car-side"></i>
                  Pune Mumbai Cab Services
                </div>
              </div>

              <div className="ysc-faq-highlight-grid">
                {travelHighlights.map((item) => (
                  <div
                    className={`ysc-faq-highlight ysc-faq-theme-${item.theme}`}
                    key={item.id}
                  >
                    <div className="ysc-faq-highlight-icon">
                      <i className={item.icon}></i>
                    </div>

                    <h4>{item.title}</h4>

                    <p>{item.subtitle}</p>

                    <span className="ysc-faq-highlight-decoration"></span>
                  </div>
                ))}
              </div>

              <div className="ysc-faq-support">
                <div className="ysc-faq-support-header">
                  <div className="ysc-faq-support-icon">
                    <i className="fa-solid fa-phone-volume"></i>
                  </div>

                  <div>
                    <h4>Need Cab Booking Assistance?</h4>

                    <p>
                      Connect with our Pune Mumbai cab
                      booking team.
                    </p>
                  </div>
                </div>

                <a
                  href="tel:+919850922035"
                  className="ysc-faq-phone"
                >
                  +91 9850922035
                </a>

                <a
                  href="mailto:booking@punemumbaicabservices.com"
                  className="ysc-faq-email"
                >
                  <i className="fa-solid fa-envelope"></i>
                  booking@punemumbaicabservices.com
                </a>

                <div className="ysc-faq-actions">
                  <a
                    href="tel:+919850922035"
                    className="ysc-faq-call-btn"
                  >
                    <i className="fa-solid fa-phone"></i>
                    Call Now
                  </a>

                  <a
                    href={`https://wa.me/919850922035?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ysc-faq-whatsapp-btn"
                  >
                    <i className="fa-brands fa-whatsapp"></i>
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
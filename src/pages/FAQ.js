import React, { useState, useId } from "react";
import "./FAQ.css";

const faqData = [
  {
    question: "How can I book a Pune to Mumbai cab?",
    answer:
      "You can book a Pune to Mumbai cab by calling +91 9850922035, sending a WhatsApp message or submitting an online enquiry. Share your pickup location, destination, travel date and preferred vehicle.",
  },
  {
    question: "Do you provide Mumbai to Pune one-way cabs?",
    answer:
      "Yes, Pune Mumbai Cab Services provides one-way cab booking options from Mumbai, Thane and Navi Mumbai to Pune with convenient doorstep pickup and drop services.",
  },
  {
    question: "Do you provide Mumbai Airport cab services?",
    answer:
      "We provide Mumbai Airport pickup and drop services for passengers travelling between Pune and Mumbai. Book your preferred cab according to your flight schedule and luggage requirements.",
  },
  {
    question: "Can I book a Navi Mumbai Airport to Pune cab?",
    answer:
      "Yes, you can book a cab from Navi Mumbai International Airport to Pune. Choose from Sedan, Ertiga, Kia Carens and Innova Crysta vehicles, subject to availability.",
  },
  {
    question: "Which vehicles are available for cab booking?",
    answer:
      "Our fleet includes Swift Dzire, Maruti Ertiga, Toyota Rumion, Kia Carens, Toyota Innova, Innova Crysta, Tempo Traveller, Force Urbania and Mini Bus.",
  },
  // {
  //   question: "Are daily Pune Mumbai cabs available?",
  //   answer:
  //     "We offer daily Pune Mumbai cab booking options for office travel, business meetings, corporate transportation, family visits and regular intercity journeys.",
  // },
  // {
  //   question: "Can I book a Pune Mumbai round-trip cab?",
  //   answer:
  //     "Yes, we offer both one-way and round-trip cab booking options for business travel, family trips, airport transfers and planned return journeys between Pune and Mumbai.",
  // },
  // {
  //   question: "What are the Pune to Mumbai cab charges?",
  //   answer:
  //     "Cab charges depend on the vehicle, pickup location, destination, travel date and trip type. Contact our booking team for the applicable fare, toll charges and parking details.",
  // },
  // {
  //   question: "Do you provide corporate and group cab services?",
  //   answer:
  //     "We provide transportation options for corporate meetings, business trips, employee travel and group journeys with Sedan, SUV, Tempo Traveller, Urbania and Mini Bus vehicles.",
  // },
  // {
  //   question: "Can I book an early morning or late-night cab?",
  //   answer:
  //     "You can request early morning and late-night cab bookings for airport transfers and intercity journeys. Advance booking is recommended to confirm vehicle and driver availability.",
  // },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const faqId = useId();

  const toggleFAQ = (index) => {
    setActiveIndex((previousIndex) =>
      previousIndex === index ? null : index
    );
  };

  const whatsappMessage = `Hello Pune Mumbai Cab Services,

I would like to enquire about cab booking.

Pickup Location:
Drop Location:
Travel Date:
Pickup Time:
Preferred Vehicle:
Number of Passengers:

Please share cab availability and fare details.

Thank you.`;

  return (
    <section className="faq-one pmcs-faq">

      <div className="faq-one__shape-1"></div>
      <div className="faq-one__shape-2"></div>

      <div className="container">

        <div className="row pmcs-faq-row">

          <div className="col-xl-6 col-lg-5">

            <div className="faq-one__left pmcs-faq-left">

              <div className="section-title text-left sec-title-animation animation-style2">

                <div className="section-title__tagline-box">

                  <div className="section-title__tagline-shape">
                    <img
                      src="/images/shapes/section-title-tagline-shape-2.png"
                      alt=""
                    />
                  </div>

                  <span className="section-title__tagline">
                    Frequently Asked Questions
                  </span>

                </div>

                <h2 className="section-title__title title-animation text-white">
                  Pune Mumbai Cab Service FAQs
                </h2>

                <p className="pmcs-faq-intro text-white">
                  Find answers to common questions about Pune
                  Mumbai cab bookings, airport transfers,
                  vehicle options and intercity travel services.
                </p>

              </div>

              <div className="faq-one__img-box">

                {/* <div className="faq-one__img">
                  <img
                    src="/images/resources/faq-one-img-1.jpg"
                    alt="Pune Mumbai Cab Services"
                    loading="lazy"
                  />
                </div> */}

                <div className="faq-one__experience-box">

                  <div className="faq-one__experience-year">
                    <i className="fas fa-car-side"></i>
                  </div>

                  <p className="faq-one__experience-text">
                    Pune Mumbai <br />
                    Cab Service
                  </p>

                </div>

              </div>

              <div className="pmcs-faq-contact">

                <div className="pmcs-faq-contact-top">

                  <div className="pmcs-faq-contact-icon">
                    <i className="fas fa-headset"></i>
                  </div>

                  <div>

                    <span>Cab Booking Assistance</span>

                    <h4>Have More Questions?</h4>

                  </div>

                </div>

                <p className="pmcs-faq-contact-description">
                  Contact our booking team for cab fares,
                  vehicle availability and travel assistance.
                </p>

                <a
                  href="tel:+919850922035"
                  className="pmcs-faq-phone"
                >
                  +91 98509 22035
                </a>

                <div className="pmcs-faq-contact-buttons">

                  <a
                    href="tel:+919850922035"
                    className="pmcs-faq-call"
                  >
                    <i className="fas fa-phone-alt"></i>
                    Call Now
                  </a>

                  <a
                    href={`https://wa.me/919850922035?text=${encodeURIComponent(
                      whatsappMessage
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pmcs-faq-whatsapp"
                  >
                    <i className="fab fa-whatsapp"></i>
                    WhatsApp
                  </a>

                </div>

              </div>

            </div>

          </div>

          <div className="col-xl-6 col-lg-7">

            <div className="faq-one__right pmcs-faq-right">

              <div className="pmcs-faq-accordion">

                {faqData.map((faq, index) => {
                  const isActive = activeIndex === index;

                  const questionId = `${faqId}-question-${index}`;

                  const answerId = `${faqId}-answer-${index}`;

                  return (
                    <div
                      className={`pmcs-faq-item ${
                        isActive ? "pmcs-faq-active" : ""
                      }`}
                      key={index}
                    >

                      <h3 className="pmcs-faq-question-heading">

                        <button
                          type="button"
                          className="pmcs-faq-question"
                          onClick={() => toggleFAQ(index)}
                          aria-expanded={isActive}
                          aria-controls={answerId}
                          id={questionId}
                        >

                          <span className="pmcs-faq-number">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <span className="pmcs-faq-question-text">
                            {faq.question}
                          </span>

                          <span
                            className="pmcs-faq-toggle"
                            aria-hidden="true"
                          >
                            <i
                              className={`fas ${
                                isActive ? "fa-minus" : "fa-plus"
                              }`}
                            ></i>
                          </span>

                        </button>

                      </h3>

                      <div
                        className="pmcs-faq-answer-wrapper"
                        id={answerId}
                        aria-labelledby={questionId}
                        aria-hidden={!isActive}
                      >

                        <div className="pmcs-faq-answer-inner">

                          <div className="pmcs-faq-answer">

                            <p>{faq.answer}</p>

                          </div>

                        </div>

                      </div>

                    </div>
                  );
                })}

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default FAQ;
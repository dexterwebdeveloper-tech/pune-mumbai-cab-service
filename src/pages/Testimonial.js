import React from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Navigation,
  Pagination,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Testimonial.css";

const testimonials = [
  {
    id: 1,
    name: "Mr. Rahul Patil",
    initials: "RP",
    designation: "Pune to Mumbai Cab",
    rating: 5,
    review:
      "Comfortable journey from Pune to Mumbai. The driver was punctual, the cab was clean and the booking process was very convenient.",
  },
  {
    id: 2,
    name: "Miss. Sneha Patil",
    initials: "SP",
    designation: "Mumbai Airport Transfer",
    rating: 5,
    review:
      "Excellent airport pickup experience. The driver was helpful with luggage and the journey to Pune was comfortable and well managed.",
  },
  {
    id: 3,
    name: "Mr. Amit Kulkarni",
    initials: "AK",
    designation: "Mumbai to Pune Cab",
    rating: 5,
    review:
      "Booked a cab from Mumbai to Pune for a business trip. Professional service, comfortable seating and convenient doorstep pickup throughout the journey.",
  },
  {
    id: 4,
    name: "Mrs. Priya Deshmukh",
    initials: "PD",
    designation: "Innova Crysta Booking",
    rating: 5,
    review:
      "Booked an Innova Crysta for our family journey. The vehicle was spacious, comfortable and suitable for travelling with children and luggage.",
  },
  {
    id: 5,
    name: "Mr. Sandeep Jadhav",
    initials: "SJ",
    designation: "Pune Mumbai Daily Cab",
    rating: 5,
    review:
      "Convenient cab service for regular Pune Mumbai travel. The booking assistance was helpful and the driver maintained a comfortable journey throughout.",
  },
  {
    id: 6,
    name: "Miss. Neha Sharma",
    initials: "NS",
    designation: "Navi Mumbai Airport Cab",
    rating: 5,
    review:
      "Had a comfortable airport transfer experience with Pune Mumbai Cab Services. Easy communication, convenient pickup and a smooth journey to Pune.",
  },
];

const Testimonial = () => {
  return (
    <section className="testimonial-one pmcs-testimonial">

      <div className="pmcs-testimonial-shape pmcs-testimonial-shape-one"></div>

      <div className="pmcs-testimonial-shape pmcs-testimonial-shape-two"></div>

      <div className="container">

        <div className="section-title text-center sec-title-animation animation-style2">

          <div className="section-title__tagline-box justify-content-center">

            <div className="section-title__tagline-shape">
              <img
                src="/images/shapes/section-title-tagline-shape-2.png"
                alt=""
              />
            </div>

            <span className="section-title__tagline">
              Customer Experiences
            </span>

          </div>

          <h2 className="section-title__title title-animation">
            Pune Mumbai Cab Service Reviews
          </h2>

          <p className="pmcs-testimonial-intro">
            Discover customer experiences with our Pune Mumbai
            cab services, airport transfers, daily travel and
            comfortable intercity journeys.
          </p>

        </div>

        <div className="testimonial-one__carousel-wrapper">

          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            slidesPerView={1}
            spaceBetween={25}
            loop={true}
            speed={800}
            grabCursor={true}
            watchOverflow={true}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={true}
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 15,
              },
              576: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1200: {
                slidesPerView: 3,
                spaceBetween: 25,
              },
            }}
            className="testimonial-swiper pmcs-testimonial-swiper"
          >

            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={testimonial.id}>

                <div
                  className={`testimonial-one__single pmcs-review-card ${
                    index % 2 === 0
                      ? "pmcs-review-dark"
                      : "pmcs-review-gold"
                  }`}
                >

                  <div className="pmcs-review-top">

                    <div className="testimonial-one__client-info">

                      <div
                        className="pmcs-review-avatar"
                        aria-hidden="true"
                      >
                        <span>{testimonial.initials}</span>
                      </div>

                      <div className="testimonial-one__content">

                        <h4 className="testimonial-one__client-name">
                          {testimonial.name}
                        </h4>

                        <p className="testimonial-one__sub-title">
                          {testimonial.designation}
                        </p>

                      </div>

                    </div>

                    <div className="pmcs-review-profile-icon">
                      <i className="fas fa-user"></i>
                    </div>

                  </div>

                  <div className="pmcs-review-divider"></div>

                  <div className="pmcs-review-rating-box">

                    <div
                      className="testimonial-one__rating"
                      aria-label={`${testimonial.rating} out of 5 stars`}
                    >

                      {Array.from(
                        { length: testimonial.rating },
                        (_, index) => (
                          <i
                            className="fas fa-star"
                            key={index}
                            aria-hidden="true"
                          ></i>
                        )
                      )}

                    </div>

                    <span className="pmcs-review-score">
                      {testimonial.rating}.0 / 5
                    </span>

                  </div>

                  <p className="testimonial-one__text">
                    {testimonial.review}
                  </p>

                  <div className="pmcs-review-bottom">

                    <div className="pmcs-review-service">
                      <i className="fas fa-car-side"></i>
                      <span>Customer Experience</span>
                    </div>

                    <div className="testimonial-one__quote">
                      <i className="fas fa-quote-right"></i>
                    </div>

                  </div>

                </div>

              </SwiperSlide>
            ))}

          </Swiper>

        </div>

        <div className="pmcs-testimonial-cta">

          <div className="pmcs-testimonial-cta-content">

            <div className="pmcs-testimonial-cta-icon">
              <i className="fas fa-headset"></i>
            </div>

            <div>
              <h4>Planning Your Pune Mumbai Journey?</h4>

              <p>
                Contact us for comfortable cabs and
                convenient airport transfers.
              </p>
            </div>

          </div>

          <div className="pmcs-testimonial-cta-buttons">

            <a
              href="tel:+919850922035"
              className="pmcs-testimonial-call"
            >
              <i className="fas fa-phone-alt"></i>
              Call Now
            </a>

            <a
              href={`https://wa.me/919850922035?text=${encodeURIComponent(
                "Hello Pune Mumbai Cab Services, I would like to enquire about cab booking."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="pmcs-testimonial-whatsapp"
            >
              <i className="fab fa-whatsapp"></i>
              Book Now
            </a>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Testimonial;
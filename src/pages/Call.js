import React from "react";

const Call = () => {
  const whatsappMessage =
    "Hello Pune Mumbai Cab Services, I would like to enquire about cab booking. Please share availability and fare details.";

  return (
    <section
      className="call-one"
      style={{
        width: "100%",
        maxWidth: "100%",
        overflowX: "clip",
      }}
    >
      <div className="container">

        <div
          className="call-one__inner wow fadeInUp"
          data-wow-delay="300ms"
          data-wow-duration="1500ms"
        >

          <div className="call-one__inner-content">

            <div
              className="call-one__bg"
              style={{
                backgroundImage:
                  "url(/images/backgrounds/call-one-bg.jpg)",
              }}
            ></div>

            <div className="call-one__left">

              <p className="call-one__sub-title">
                Pune Mumbai Cab Booking
              </p>

              <h4 className="call-one__title">
                Book Your Pune Mumbai Cab Today
              </h4>

            </div>

            <div className="call-one__details">

              <div className="call-one__icon">
                <span className="icon-call-2"></span>
              </div>

              <div className="call-one__content">

                <p>Call for Cab Booking</p>

                <h4>
                  <a href="tel:+919850922035">
                    +91 98509 22035
                  </a>
                </h4>

              </div>

            </div>

            <div className="call-one__btn-box">

              <a
                href={`https://wa.me/919850922035?text=${encodeURIComponent(
                  whatsappMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="thm-btn"
              >
                Book Now
                <span className="fab fa-whatsapp"></span>
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Call;
import React from "react";
import "./FloatingContact.css";

const FloatingContact = () => {
  const phoneNumber = "+919850922035";
  const whatsappNumber = "919850922035";

  const message = [
    "*PUNE MUMBAI CAB SERVICES*",
    "",
    "Hello Team,",
    "",
    "I would like to book a cab for my upcoming journey.",
    "",
    "*Booking Details:*",
    "",
    "Customer Name:",
    "Mobile Number:",
    "Pickup Location:",
    "Drop Location:",
    "Journey Date:",
    "Pickup Time:",
    "Trip Type: One Way / Round Trip / Airport Transfer",
    "Number of Passengers:",
    "Preferred Vehicle:",
    "",
    "Please share vehicle availability, cab fares and booking details.",
    "",
    "Thank you!",
    "",
    "www.punemumbaicabservices.com",
  ].join("\n");

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <div className="ysc-quick-contact">

      <a
        href={`tel:${phoneNumber}`}
        className="ysc-quick-btn ysc-quick-call"
        aria-label="Call Pune Mumbai Cab Services"
        title="Call Pune Mumbai Cab Services"
      >
        <i
          className="fas fa-phone-volume"
          aria-hidden="true"
        ></i>

        <span>Call Now</span>
      </a>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="ysc-quick-btn ysc-quick-whatsapp"
        aria-label="Book Pune Mumbai Cab on WhatsApp"
        title="Pune Mumbai WhatsApp Cab Booking"
      >
        <i
          className="fab fa-whatsapp"
          aria-hidden="true"
        ></i>

        <span>WhatsApp</span>
      </a>

    </div>
  );
};

export default FloatingContact;
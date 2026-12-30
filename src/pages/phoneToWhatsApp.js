import React, { useState } from "react";
import "./ContactShowcase.css";

const defaultData = {
  contactNumbers: ["+91 9850922035"],
  email: "booking@punemumbaicabservices.com",
};

const normalizePhone = (num) => {
  const digits = String(num || "").replace(/\D/g, "");

  return digits.length === 10 ? `91${digits}` : digits;
};

const phoneToWhatsApp = (num, keyword) => {
  const message = encodeURIComponent(
    "Hello Pune Mumbai Cab Services Team,\n\n" +
      `I would like to enquire about ${
        keyword || "Pune Mumbai Cab Service"
      }.\n\n` +
      "Please share the available vehicles, cab fares " +
      "and booking details.\n\n" +
      "Pickup Location:\n" +
      "Drop Location:\n" +
      "Journey Date:\n" +
      "Pickup Time:\n" +
      "Number of Passengers:\n\n" +
      "Thank you!"
  );

  return `https://wa.me/${normalizePhone(num)}?text=${message}`;
};

export default function ContactShowcase({
  keyword = "",
  contactData: incoming,
}) {
  const [copied, setCopied] = useState("");
  const [copyError, setCopyError] = useState("");

  const data = {
    ...defaultData,
    ...(incoming || {}),
    contactNumbers:
      Array.isArray(incoming?.contactNumbers) &&
      incoming.contactNumbers.length
        ? incoming.contactNumbers
        : defaultData.contactNumbers,
  };

  const primary = data.contactNumbers[0] || "";

  const heading =
    keyword && keyword.trim() !== ""
      ? `${keyword} Contact Number`
      : "Pune Mumbai Cab Service Contact Number";

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setCopyError("");
    } catch {
      setCopied("");
      setCopyError("Unable to copy. Please copy manually.");
    }
  };

  return (
    <section className="contactWrap">
      <div className="contactCard">

        <header className="contactHeader">
          <div className="contactHeaderIcon">
            <i className="fa-solid fa-headset"></i>
          </div>

          <div className="contactHeaderContent">
            <span className="contactEyebrow">
              PUNE MUMBAI CAB SERVICES
            </span>

            <h3>{heading}</h3>
          </div>
        </header>

        <p className="subText">
          Planning your next journey? Contact Pune Mumbai
          Cab Services for one-way cabs, round-trip bookings,
          airport transfers, daily cab fares and vehicle
          availability.
        </p>

        <div className="grid">

          <div className="contactPhonePanel">

            <div className="contactFieldHeading">
              <div className="contactFieldIcon">
                <i className="fa-solid fa-phone-volume"></i>
              </div>

              <div>
                <span className="fieldLabel">
                  Mobile Number
                </span>

                <p>Connect with our booking team</p>
              </div>
            </div>

            <ul className="phones">
              {data.contactNumbers.map((number, index) => (
                <li key={index} className="phoneRow">

                  <a
                    href={`tel:+${normalizePhone(number)}`}
                    className="btnCall"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3.11 5.18 2 2 0 0 1 5.09 3h3a2 2 0 0 1 2 1.72c.12.86.32 1.69.6 2.49a2 2 0 0 1-.45 2.11l-1.27 1.27a16 16 0 0 0 6.88 6.88l1.27-1.27a2 2 0 0 1 2.11-.45c.8.28 1.63.48 2.49.6A2 2 0 0 1 22 16.92z"
                        stroke="currentColor"
                        strokeWidth="1.7"
                      />
                    </svg>

                    <span>{number}</span>
                  </a>

                  <button
                    type="button"
                    className="btnGhost"
                    onClick={() => copy(number)}
                    aria-label={`Copy ${number}`}
                  >
                    <i
                      className={
                        copied === number
                          ? "fa-solid fa-check"
                          : "fa-regular fa-copy"
                      }
                    ></i>

                    {copied === number ? "Copied" : "Copy"}
                  </button>

                </li>
              ))}
            </ul>

            <div className="ctaRow">

              <a
                href={phoneToWhatsApp(primary, keyword)}
                target="_blank"
                rel="noopener noreferrer"
                className="btnWhats"
              >
                <i className="fa-brands fa-whatsapp"></i>
                 WhatsApp
              </a>

              <a
                href={`tel:+${normalizePhone(primary)}`}
                className="btnPrimary"
              >
                <i className="fa-solid fa-phone"></i>
                Call Now
              </a>

            </div>

          </div>

          <div className="contactEmailPanel">

            <div className="contactFieldHeading">
              <div className="contactFieldIcon">
                <i className="fa-solid fa-envelope-open-text"></i>
              </div>

              <div>
                <span className="fieldLabel">
                  Email Address
                </span>

                <p>Send your travel requirements</p>
              </div>
            </div>

            <div className="emailRow">

              <a
                href={`mailto:${data.email}`}
                className="emailLink"
              >
                <i className="fa-solid fa-envelope"></i>
                <span>{data.email}</span>
              </a>

              <button
                type="button"
                className="btnGhost"
                onClick={() => copy(data.email)}
                aria-label="Copy email address"
              >
                <i
                  className={
                    copied === data.email
                      ? "fa-solid fa-check"
                      : "fa-regular fa-copy"
                  }
                ></i>

                {copied === data.email ? "Copied" : "Copy"}
              </button>

            </div>

            <ul className="bullets">
              <li>
                <i className="fa-solid fa-circle-check"></i>
                Pune Mumbai Daily Cab Booking
              </li>

              <li>
                <i className="fa-solid fa-circle-check"></i>
                Airport Pickup & Drop Assistance
              </li>

              <li>
                <i className="fa-solid fa-circle-check"></i>
                One Way & Round Trip Cab Enquiries
              </li>
            </ul>

          </div>

        </div>

        <div className="contactCopyStatus" role="status">
          {copyError || (copied ? "Copied to clipboard." : "")}
        </div>

        <div className="contactBottom">

          <div className="contactBottomIcon">
            <i className="fa-solid fa-route"></i>
          </div>

          <div className="contactBottomContent">
            <h4>Your Pune Mumbai Travel Partner</h4>

            <p>
              Daily Cabs · Airport Transfers · One Way ·
              Round Trip
            </p>
          </div>

        </div>

        <div className="contactColorStrip">
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>
    </section>
  );
}
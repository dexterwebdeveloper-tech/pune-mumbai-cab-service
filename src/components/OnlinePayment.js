import React, { useState } from "react";
import "./OnlinePayment.css";

const MERCHANT_UPI_ID = "";
const MERCHANT_NAME = "Pune Mumbai Cab Services";

const WHATSAPP_NUMBER = "919850922035";
const CONTACT_NUMBER = "+91 9850922035";
const CONTACT_EMAIL = "booking@punemumbaicabservices.com";
const CONTACT_WEBSITE = "https://www.punemumbaicabservices.com/";

const initialForm = {
  fullname: "",
  phone: "",
  bookingId: "",
  amount: "",
  transactionId: "",
  paymentDate: "",
  message: "",
};

const getTodayLocal = () => {
  const today = new Date();

  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
};

const OnlinePayment = () => {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [verificationError, setVerificationError] = useState("");
  const [showPayment, setShowPayment] = useState(false);
  const [copied, setCopied] = useState(false);

  const isUpiConfigured = Boolean(MERCHANT_UPI_ID.trim());

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === "phone"
          ? value.replace(/\D/g, "").slice(0, 10)
          : value,
    }));

    setError("");
    setVerificationError("");
    setCopied(false);

    if (
      ["fullname", "phone", "bookingId", "amount"].includes(name)
    ) {
      setShowPayment(false);
    }
  };

  const validateBooking = () => {
    if (!form.fullname.trim()) {
      return "Please enter your full name.";
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      return "Please enter a valid 10-digit Indian mobile number.";
    }

    if (!form.bookingId.trim()) {
      return "Please enter your booking reference.";
    }

    const amount = Number(form.amount);

    if (
      !form.amount ||
      !Number.isFinite(amount) ||
      amount < 0.01 ||
      !/^\d+(\.\d{1,2})?$/.test(form.amount)
    ) {
      return "Please enter a valid payment amount.";
    }

    return "";
  };

  const handleProceed = (e) => {
    e.preventDefault();

    const validationError = validateBooking();

    if (validationError) {
      setError(validationError);
      setShowPayment(false);
      return;
    }

    if (!isUpiConfigured) {
      setError(
        "Online UPI payment is not configured yet. Please contact Pune Mumbai Cab Services for verified payment details."
      );

      setShowPayment(false);
      return;
    }

    setError("");
    setShowPayment(true);
  };

  const upiUrl =
    isUpiConfigured && showPayment
      ? `upi://pay?${new URLSearchParams({
          pa: MERCHANT_UPI_ID.trim(),
          pn: MERCHANT_NAME,
          am: Number(form.amount).toFixed(2),
          cu: "INR",
          tn: `Booking ${form.bookingId.trim()}`,
        }).toString()}`
      : "";

  const copyUpiId = async () => {
    if (!isUpiConfigured) return;

    try {
      await navigator.clipboard.writeText(
        MERCHANT_UPI_ID.trim()
      );

      setCopied(true);
      setError("");
    } catch {
      setError(
        "Unable to copy the UPI ID. Please copy it manually."
      );
    }
  };

  const sendPaymentDetails = (e) => {
    e.preventDefault();

    const validationError = validateBooking();

    if (validationError) {
      setVerificationError(validationError);
      return;
    }

    if (!form.transactionId.trim()) {
      setVerificationError(
        "Please enter the transaction / UTR number."
      );
      return;
    }

    if (!form.paymentDate) {
      setVerificationError(
        "Please select your payment date."
      );
      return;
    }

    if (form.paymentDate > getTodayLocal()) {
      setVerificationError(
        "Payment date cannot be in the future."
      );
      return;
    }

    const formattedDate = new Date(
      `${form.paymentDate}T00:00:00`
    ).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });

    const message = [
      "💳 *PAYMENT VERIFICATION REQUEST*",
      "*PUNE MUMBAI CAB SERVICES*",
      "━━━━━━━━━━━━━━━━━━━━",
      "",
      "👤 *CUSTOMER DETAILS*",
      `Customer Name: ${form.fullname.trim()}`,
      `Mobile Number: +91 ${form.phone}`,
      `Booking Reference: ${form.bookingId.trim()}`,
      "",
      "💰 *PAYMENT INFORMATION*",
      `Paid Amount: ₹${Number(form.amount).toFixed(2)}`,
      "Payment Method: UPI",
      `Transaction / UTR ID: ${form.transactionId.trim()}`,
      `Payment Date: ${formattedDate}`,
      "",
      "📝 *ADDITIONAL MESSAGE*",
      form.message.trim() || "No additional message",
      "",
      "I have made a payment towards my cab booking with Pune Mumbai Cab Services.",
      "Please verify the transaction and confirm receipt of payment.",
      "",
      "Thank you!",
      "",
      "━━━━━━━━━━━━━━━━━━━━",
      "*Pune Mumbai Cab Services*",
      "📞 +91 9850922035",
      "📧 booking@punemumbaicabservices.com",
      "🌐 www.punemumbaicabservices.com",
    ].join("\n");

    setVerificationError("");

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        message
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const supportMessage = encodeURIComponent(
    "Hello Pune Mumbai Cab Services Team,\n\n" +
      "I need assistance with my cab booking payment.\n\n" +
      "Please share your verified UPI payment details, " +
      "booking payment information and payment confirmation process.\n\n" +
      "Thank you!"
  );

  const supportUrl =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${supportMessage}`;

  return (
    <main className="ntpay-page">
      <section className="ntpay-hero">
        <div className="container">
          <div className="ntpay-hero-grid">
            <div className="ntpay-hero-content">
              <span className="ntpay-eyebrow">
                <i className="fas fa-credit-card" />
                PUNE MUMBAI CAB SERVICES PAYMENT CENTRE
              </span>

              <h1>
                Online <span>Payment</span>
              </h1>

              <p>
                Convenient cab booking payments for Pune to
                Mumbai cabs, Mumbai to Pune taxis, Mumbai
                Airport transfers, Navi Mumbai Airport
                pickups, daily cab services and round-trip
                journeys. Complete your booking payment
                and submit your transaction details for
                verification with Pune Mumbai Cab Services.
              </p>

              <div className="ntpay-hero-tags">
                <span>
                  <i className="fas fa-check-circle" />
                  UPI Payment
                </span>

                <span>
                  <i className="fas fa-check-circle" />
                  Booking Verification
                </span>

                <span>
                  <i className="fas fa-check-circle" />
                  Customer Assistance
                </span>
              </div>

              <div className="ntpay-breadcrumb">
                <a href="/">Home</a>
                <span>/</span>
                <strong>Online Payment</strong>
              </div>
            </div>

            <div className="ntpay-hero-brand">
              <img
                src="/images/logo.jpg"
                alt="Pune Mumbai Cab Services Logo"
              />

              <div className="ntpay-brand-divider" />

              <span>PAYMENT ASSISTANCE</span>

              <h3>
                Convenient Payments. Comfortable Journeys.
              </h3>

              <p>
                Pune Mumbai Cabs · Airport Transfers · UPI
                Payment
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="ntpay-section">
        <div className="container">
          <div className="ntpay-section-heading">
            <span>ONLINE PAYMENT CENTRE</span>

            <h2>
              Pay for Your <em>Cab Booking</em>
            </h2>

            <div className="ntpay-heading-line" />

            <p>
              Enter your confirmed booking information and
              the payment amount provided by Pune Mumbai
              Cab Services to proceed with your one-way
              cab, round-trip taxi, airport transfer or
              daily cab reservation payment.
            </p>
          </div>

          <div className="row g-4 align-items-stretch">
            <div className="col-12 col-lg-8">
              <div className="ntpay-form-card">
                <div className="ntpay-card-heading">
                  <div className="ntpay-card-heading-icon">
                    <i className="fas fa-receipt" />
                  </div>

                  <div>
                    <span>STEP 01</span>
                    <h3>Booking & Payment Details</h3>
                  </div>
                </div>

                <form onSubmit={handleProceed}>
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label
                        className="ntpay-label"
                        htmlFor="ntpay-fullname"
                      >
                        Customer Name *
                      </label>

                      <input
                        id="ntpay-fullname"
                        type="text"
                        className="form-control ntpay-input"
                        name="fullname"
                        placeholder="Enter your full name"
                        value={form.fullname}
                        onChange={handleChange}
                        autoComplete="name"
                        maxLength={100}
                        required
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <label
                        className="ntpay-label"
                        htmlFor="ntpay-phone"
                      >
                        Mobile Number *
                      </label>

                      <input
                        id="ntpay-phone"
                        type="tel"
                        className="form-control ntpay-input"
                        name="phone"
                        placeholder="10-digit mobile number"
                        value={form.phone}
                        onChange={handleChange}
                        inputMode="numeric"
                        pattern="[6-9][0-9]{9}"
                        maxLength={10}
                        autoComplete="tel-national"
                        required
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <label
                        className="ntpay-label"
                        htmlFor="ntpay-booking"
                      >
                        Booking Reference *
                      </label>

                      <input
                        id="ntpay-booking"
                        type="text"
                        className="form-control ntpay-input"
                        name="bookingId"
                        placeholder="Booking ID / Reference"
                        value={form.bookingId}
                        onChange={handleChange}
                        maxLength={80}
                        required
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <label
                        className="ntpay-label"
                        htmlFor="ntpay-amount"
                      >
                        Payment Amount (₹) *
                      </label>

                      <input
                        id="ntpay-amount"
                        type="number"
                        className="form-control ntpay-input"
                        name="amount"
                        placeholder="Enter payment amount"
                        min="0.01"
                        step="0.01"
                        value={form.amount}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <div className="ntpay-method-title">
                        Available Payment Method
                      </div>

                      <div className="ntpay-method-card">
                        <div className="ntpay-method-icon">
                          <i className="fas fa-mobile-alt" />
                        </div>

                        <div>
                          <strong>UPI Payment</strong>

                          <p>
                            Pay using Google Pay, PhonePe,
                            Paytm, BHIM or another supported
                            UPI application once verified
                            payment details are available.
                          </p>

                          <div className="ntpay-payment-apps">
                            <span>Google Pay</span>
                            <span>PhonePe</span>
                            <span>Paytm</span>
                            <span>BHIM UPI</span>
                          </div>
                        </div>

                        <span className="ntpay-method-check">
                          <i className="fas fa-check" />
                        </span>
                      </div>
                    </div>

                    {!isUpiConfigured && (
                      <div className="col-12">
                        <div className="ntpay-config-notice">
                          <i className="fas fa-info-circle" />

                          <div>
                            <strong>
                              Online Payment Setup Pending
                            </strong>

                            <p>
                              Please contact Pune Mumbai
                              Cab Services at{" "}
                              <a href="tel:+919850922035">
                                {CONTACT_NUMBER}
                              </a>{" "}
                              for verified UPI payment
                              details and booking payment
                              assistance.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {error && (
                      <div className="col-12">
                        <div
                          className="ntpay-error"
                          role="alert"
                        >
                          {error}
                        </div>
                      </div>
                    )}

                    <div className="col-12">
                      {isUpiConfigured ? (
                        <button
                          type="submit"
                          className="ntpay-proceed-btn"
                        >
                          Proceed to UPI Payment
                          <i className="fas fa-arrow-right" />
                        </button>
                      ) : (
                        <a
                          href={supportUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ntpay-proceed-btn"
                        >
                          <i className="fab fa-whatsapp" />
                          Request Verified Payment Details
                        </a>
                      )}
                    </div>
                  </div>
                </form>

                {showPayment && isUpiConfigured && (
                  <div className="ntpay-payment-panel">
                    <div className="ntpay-payment-panel-heading">
                      <span>STEP 02</span>

                      <h3>Complete Your Payment</h3>

                      <p>
                        Verify the merchant name, UPI ID and
                        payment amount before approving your
                        transaction in your UPI application.
                      </p>
                    </div>

                    <div className="ntpay-amount-display">
                      <span>PAYMENT AMOUNT</span>

                      <strong>
                        ₹
                        {Number(form.amount).toLocaleString(
                          "en-IN",
                          {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          }
                        )}
                      </strong>
                    </div>

                    <div className="ntpay-upi-details">
                      <span>MERCHANT NAME</span>

                      <strong>{MERCHANT_NAME}</strong>
                    </div>

                    <div className="ntpay-upi-details">
                      <span>MERCHANT UPI ID</span>

                      <div>
                        <strong>{MERCHANT_UPI_ID}</strong>

                        <button
                          type="button"
                          onClick={copyUpiId}
                        >
                          <i
                            className={
                              copied
                                ? "fas fa-check"
                                : "fas fa-copy"
                            }
                          />

                          {copied ? "Copied!" : "Copy"}
                        </button>
                      </div>
                    </div>

                    <a
                      className="ntpay-upi-btn"
                      href={upiUrl}
                    >
                      <i className="fas fa-mobile-alt" />
                      Open UPI App to Pay
                    </a>

                    <p className="ntpay-upi-note">
                      <i className="fas fa-info-circle" />

                      Payment is completed in your UPI app.
                      If your device does not support UPI
                      links, copy the verified UPI ID and
                      pay using your mobile payment
                      application. Return here to submit
                      your transaction details for
                      verification.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="col-12 col-lg-4">
              <aside className="ntpay-info-card">
                <div className="ntpay-info-icon">
                  <i className="fas fa-headset" />
                </div>

                <span className="ntpay-info-eyebrow">
                  PUNE MUMBAI CAB SERVICES SUPPORT
                </span>

                <h3>Payment Assistance</h3>

                <p>
                  Need assistance with your Pune Mumbai cab
                  booking or airport transfer payment?
                  Contact our booking team for verified
                  payment information, advance booking
                  payments, balance payments and
                  transaction-related support.
                </p>

                <div className="ntpay-info-item">
                  <i className="fas fa-phone-alt" />

                  <div>
                    <span>CALL US</span>

                    <a href="tel:+919850922035">
                      {CONTACT_NUMBER}
                    </a>
                  </div>
                </div>

                <div className="ntpay-info-item">
                  <i className="fas fa-envelope" />

                  <div>
                    <span>EMAIL US</span>

                    <a href={`mailto:${CONTACT_EMAIL}`}>
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="ntpay-info-item">
                  <i className="fas fa-globe" />

                  <div>
                    <span>OUR WEBSITE</span>

                    <a
                      href={CONTACT_WEBSITE}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      www.punemumbaicabservices.com
                    </a>
                  </div>
                </div>

                <div className="ntpay-info-divider" />

                <h4>Before You Pay</h4>

                <ul>
                  <li>
                    Confirm your cab reservation with Pune
                    Mumbai Cab Services.
                  </li>

                  <li>
                    Verify your booking reference and
                    confirmed payment amount.
                  </li>

                  <li>
                    Check the merchant name and verified
                    UPI recipient details.
                  </li>

                  <li>
                    Confirm applicable toll, parking and
                    additional travel charges with our team.
                  </li>

                  <li>
                    Keep your transaction reference or
                    UTR number for payment verification.
                  </li>

                  <li>
                    Never share your UPI PIN, banking
                    password or OTP with anyone.
                  </li>
                </ul>

                <a
                  href={supportUrl}
                  className="ntpay-help-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-whatsapp" />
                  WhatsApp Support
                </a>

                <div className="ntpay-office">
                  <i className="fas fa-map-marker-alt" />

                  <div>
                    <strong>
                      Pune Mumbai Cab Services
                    </strong>

                    <address>
                      Office No. 2, Ingale Nagar,
                      <br />
                      Shree Ganesh Heights,
                      <br />
                      Behind Daulat Petrol Pump,
                      <br />
                      Bhugaon, Pune, Maharashtra - 412115.
                    </address>
                  </div>
                </div>
              </aside>
            </div>
          </div>

          <div className="ntpay-verification">
            <div className="ntpay-verification-header">
              <div className="ntpay-verification-icon">
                <i className="fas fa-file-invoice-dollar" />
              </div>

              <div>
                <span>STEP 03</span>

                <h3>Already Made a Payment?</h3>

                <p>
                  Complete your booking information above
                  and submit your payment transaction
                  details below for manual verification
                  by the Pune Mumbai Cab Services team
                  through WhatsApp. Our booking team will
                  verify your transaction before confirming
                  receipt of payment.
                </p>
              </div>
            </div>

            <form onSubmit={sendPaymentDetails}>
              <div className="row g-3">
                <div className="col-12 col-md-4">
                  <label
                    className="ntpay-label"
                    htmlFor="ntpay-utr"
                  >
                    Transaction / UTR Number *
                  </label>

                  <input
                    id="ntpay-utr"
                    type="text"
                    className="form-control ntpay-input"
                    name="transactionId"
                    placeholder="Enter transaction reference"
                    value={form.transactionId}
                    onChange={handleChange}
                    maxLength={100}
                    required
                  />
                </div>

                <div className="col-12 col-md-4">
                  <label
                    className="ntpay-label"
                    htmlFor="ntpay-date"
                  >
                    Payment Date *
                  </label>

                  <input
                    id="ntpay-date"
                    type="date"
                    className="form-control ntpay-input"
                    name="paymentDate"
                    value={form.paymentDate}
                    onChange={handleChange}
                    max={getTodayLocal()}
                    required
                  />
                </div>

                <div className="col-12 col-md-4">
                  <label
                    className="ntpay-label"
                    htmlFor="ntpay-message"
                  >
                    Additional Message
                  </label>

                  <input
                    id="ntpay-message"
                    type="text"
                    className="form-control ntpay-input"
                    name="message"
                    placeholder="Optional payment note"
                    value={form.message}
                    onChange={handleChange}
                    maxLength={300}
                  />
                </div>

                {verificationError && (
                  <div className="col-12">
                    <div
                      className="ntpay-error"
                      role="alert"
                    >
                      {verificationError}
                    </div>
                  </div>
                )}

                <div className="col-12 text-center">
                  <button
                    type="submit"
                    className="ntpay-confirm-btn"
                  >
                    <i className="fab fa-whatsapp" />
                    Send Payment Details on WhatsApp
                  </button>

                  <p className="ntpay-verification-note">
                    <i className="fas fa-info-circle" />

                    Review your message and press Send in
                    WhatsApp. Payment confirmation is
                    subject to transaction verification
                    by the Pune Mumbai Cab Services
                    booking team.
                  </p>
                </div>
              </div>
            </form>
          </div>

          <div className="ntpay-security-banner">
            <div className="ntpay-security-icon">
              <i className="fas fa-shield-alt" />
            </div>

            <div>
              <h4>Your Payment Safety Matters</h4>

              <p>
                Pune Mumbai Cab Services does not ask for
                your UPI PIN, banking password or OTP
                through this website or WhatsApp. Always
                verify the merchant recipient details,
                booking reference and confirmed payment
                amount before completing any transaction.
                Keep your payment receipt for future
                booking reference.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="ntpay-footer">
        <div className="container ntpay-footer-inner">
          <div>
            <span>Pune Mumbai Cab Services</span>

            <h2>Book Your Journey With Confidence</h2>

            <p>
              Pune to Mumbai · Mumbai to Pune · Mumbai
              Airport · Navi Mumbai Airport · One Way
              Cabs · Round Trip Cabs · Daily Cab Services
            </p>
          </div>

          <a href="tel:+919850922035">
            <i className="fas fa-phone-alt" />
            Call {CONTACT_NUMBER}
          </a>
        </div>
      </section>
    </main>
  );
};

export default OnlinePayment;
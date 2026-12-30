import React from "react";
import "./VisionMission.css";

const VisionMission = () => {
  const visionMissionData = [
    {
      id: "01",
      theme: "vision",
      icon: "fa-eye",
      subtitle: "CONNECTING CITIES, BUILDING RELATIONSHIPS",
      title: "Our Vision",
      description:
        "At Pune Mumbai Cab Services, our vision is to become a preferred transportation partner for passengers travelling between Pune, Mumbai, Navi Mumbai and surrounding destinations. We aim to redefine intercity travel through dependable daily cab services, convenient airport transfers, premium vehicle options and customer-focused transportation solutions while building lasting relationships through trust, comfort and service excellence.",
      points: [
        {
          icon: "fa-route",
          text: "Trusted Pune Mumbai Travel Network",
        },
        {
          icon: "fa-plane-departure",
          text: "Seamless Airport Connectivity",
        },
        {
          icon: "fa-users",
          text: "Customer-Focused Travel Solutions",
        },
        {
          icon: "fa-chart-line",
          text: "Continuous Service Excellence",
        },
      ],
      delay: 100,
    },
    {
      id: "02",
      theme: "mission",
      icon: "fa-bullseye",
      subtitle: "MAKING EVERY JOURNEY BETTER",
      title: "Our Mission",
      description:
        "Our mission is to deliver convenient, comfortable and affordable Pune Mumbai cab services for daily commuters, airport passengers, corporate travellers and families. Pune Mumbai Cab Services strives to provide flexible one-way and round-trip bookings, professional drivers, well-maintained vehicles, transparent cab fares and personalized booking assistance for Mumbai Airport, Navi Mumbai Airport and intercity travel requirements.",
      points: [
        {
          icon: "fa-shield-halved",
          text: "Safe & Comfortable Cab Journeys",
        },
        {
          icon: "fa-indian-rupee-sign",
          text: "Transparent & Competitive Fares",
        },
        {
          icon: "fa-id-card",
          text: "Experienced Professional Drivers",
        },
        {
          icon: "fa-headset",
          text: "Dedicated Booking Assistance",
        },
      ],
      delay: 200,
    },
  ];

  const coreValues = [
    {
      icon: "fa-shield-halved",
      title: "Passenger Safety",
      description: "Your safety remains our priority",
    },
    {
      icon: "fa-couch",
      title: "Premium Comfort",
      description: "Comfortable intercity journeys",
    },
    {
      icon: "fa-clock",
      title: "Punctual Service",
      description: "Respecting your valuable time",
    },
    {
      icon: "fa-handshake",
      title: "Customer Trust",
      description: "Building lasting relationships",
    },
  ];

  return (
    <section className="ysc-vm-section">
      <div className="container">

        <div
          className="ysc-vm-heading"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <span className="ysc-vm-subtitle">
            <i className="fa-solid fa-compass"></i>
            OUR PURPOSE · OUR COMMITMENT
          </span>

          <h2>
            Connecting Pune & Mumbai,{" "}
            <em>Delivering Excellence</em>
          </h2>

          <div className="ysc-vm-heading-line">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p>
            Pune Mumbai Cab Services is dedicated to making
            intercity transportation convenient, comfortable
            and dependable through personalized cab booking,
            seamless airport connectivity, professional
            drivers and premium travel solutions for every
            passenger.
          </p>
        </div>

        <div className="row g-4">
          {visionMissionData.map((item) => (
            <div
              className="col-12 col-md-6"
              key={item.id}
            >
              <article
                className={`ysc-vm-card ysc-vm-${item.theme}`}
                data-aos="fade-up"
                data-aos-delay={item.delay}
              >
                <div className="ysc-vm-decoration"></div>

                <i
                  className={`fa-solid ${item.icon} ysc-vm-bg-icon`}
                  aria-hidden="true"
                ></i>

                <div className="ysc-vm-card-top">
                  <div className="ysc-vm-main-icon">
                    <i
                      className={`fa-solid ${item.icon}`}
                      aria-hidden="true"
                    ></i>
                  </div>

                  <span className="ysc-vm-card-number">
                    {item.id}
                  </span>
                </div>

                <div className="ysc-vm-card-content">
                  <span className="ysc-vm-card-label">
                    {item.subtitle}
                  </span>

                  <h3>{item.title}</h3>

                  <div className="ysc-vm-card-line">
                    <span></span>
                    <span></span>
                  </div>

                  <p>{item.description}</p>
                </div>

                <div className="ysc-vm-points">
                  {item.points.map((point) => (
                    <div
                      className="ysc-vm-point"
                      key={point.text}
                    >
                      <div className="ysc-vm-point-icon">
                        <i
                          className={`fa-solid ${point.icon}`}
                          aria-hidden="true"
                        ></i>
                      </div>

                      <span>{point.text}</span>

                      <i
                        className="fa-solid fa-circle-check ysc-vm-check"
                        aria-hidden="true"
                      ></i>
                    </div>
                  ))}
                </div>

                <div className="ysc-vm-card-strip">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </article>
            </div>
          ))}
        </div>

        <div
          className="ysc-vm-values"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <div className="ysc-vm-values-heading">
            <span>THE PRINCIPLES BEHIND EVERY JOURNEY</span>

            <h3>Our Core Values</h3>
          </div>

          <div className="row g-3">
            {coreValues.map((value, index) => (
              <div
                className="col-6 col-md-3"
                key={value.title}
              >
                <div
                  className={`ysc-vm-value-card ysc-vm-value-${index + 1}`}
                >
                  <div className="ysc-vm-value-icon">
                    <i
                      className={`fa-solid ${value.icon}`}
                      aria-hidden="true"
                    ></i>
                  </div>

                  <h4>{value.title}</h4>

                  <p>{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="ysc-vm-bottom">
          <div className="ysc-vm-bottom-icon">
            <i className="fa-solid fa-road"></i>
          </div>

          <div className="ysc-vm-bottom-content">
            <h3>
              Two Cities. One Trusted Travel Partner.
            </h3>

            <p>
              Pune to Mumbai · Mumbai to Pune · Airport
              Transfers · Daily Cab Services
            </p>
          </div>

          <div className="ysc-vm-brand">
            Pune Mumbai <span>Cab Services</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default VisionMission;
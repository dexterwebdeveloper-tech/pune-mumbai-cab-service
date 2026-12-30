
import React from "react";

const Process = () => {
  const processSteps = [
    {
      icon: "icon-car-wash",
      title: "Choose A Car",
      description:
        "Open multipy a green form lesser their from in made herb multiply",
      background:
        "/images/backgrounds/process-one-single-bg-1.jpg",
      animation: "fadeInLeft",
      delay: "100ms",
    },
    {
      icon: "icon-in-person",
      title: "Come In Contact",
      description:
        "Open multipy a green form lesser their from in made herb multiply",
      background:
        "/images/backgrounds/process-one-single-bg-2.jpg",
      animation: "fadeInLeft",
      delay: "300ms",
    },
    {
      icon: "icon-car-insurance",
      title: "Pick-Up Locations",
      description:
        "Open multipy a green form lesser their from in made herb multiply",
      background:
        "/images/backgrounds/process-one-single-bg-3.jpg",
      animation: "fadeInRight",
      delay: "500ms",
    },
    {
      icon: "icon-steering-wheel",
      title: "Enjoy Driving",
      description:
        "Open multipy a green form lesser their from in made herb multiply",
      background:
        "/images/backgrounds/process-one-single-bg-4.jpg",
      animation: "fadeInRight",
      delay: "700ms",
    },
  ];

  return (
    <section className="process-one p-0 py-2">
      <div className="container">

        {/* Section Title */}
        <div className="section-title text-center sec-title-animation animation-style2">

          <div className="section-title__tagline-box justify-content-center">
            <div className="section-title__tagline-shape">
              <img
                src="/images/shapes/section-title-tagline-shape-2.png"
                alt=""
              />
            </div>

            <span className="section-title__tagline">
              Steps
            </span>
          </div>

          <h2 className="section-title__title title-animation">
            Car Rental Process
          </h2>

        </div>

        {/* Process Cards */}
        <div className="row">
          {processSteps.map((step, index) => (
            <div
              className={`col-xl-3 col-lg-6 col-md-6 wow ${step.animation}`}
              data-wow-delay={step.delay}
              data-wow-duration="1500ms"
              key={index}
            >
              <div className="process-one__single">

                {/* Background Image */}
                <div
                  className="process-one__single-bg"
                  style={{
                    backgroundImage: `url(${step.background})`,
                  }}
                ></div>

                {/* Icon Box */}
                <div className="process-one__icon-box">

                  <div className="process-one__icon-shape"></div>

                  <div className="process-one__icon">
                    <span className={step.icon}></span>
                  </div>

                  <div className="process-one__count"></div>

                </div>

                {/* Content */}
                <h3 className="process-one__title">
                  {step.title}
                </h3>

                <p className="process-one__text">
                  {step.description}
                </p>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Process;

import React, { useEffect, useRef, useState } from "react";

const AnimatedCounter = ({ target, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const counterRef = useRef(null);

  useEffect(() => {
    const element = counterRef.current;

    if (!element) return;

    let animationFrame;
    let startTime = null;
    let hasAnimated = false;
    const duration = 2000;

    const animate = (currentTime) => {
      if (startTime === null) {
        startTime = currentTime;
      }

      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const easeOut = 1 - Math.pow(1 - progress, 3);

      setCount(Math.floor(easeOut * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    if (!("IntersectionObserver" in window)) {
      setCount(target);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          hasAnimated = true;

          animationFrame = requestAnimationFrame(animate);

          observer.unobserve(element);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [target]);

  return (
    <div className="counter-one__count-box" ref={counterRef}>
      <h3 className="odometer">
        {count.toLocaleString("en-IN")}
      </h3>
      <span>{suffix}</span>
    </div>
  );
};

const Counter = () => {
  const counterData = [
    {
      icon: "icon-car",
      count: 150,
      suffix: "+",
      title: "Available Cabs",
      animation: "fadeInUp",
      delay: "100ms",
    },
    {
      icon: "icon-mileage",
      count: 25000,
      suffix: "+",
      title: "Completed Trips",
      animation: "fadeInUp",
      delay: "200ms",
    },
    {
      icon: "icon-range",
      count: 20000,
      suffix: "+",
      title: "Happy Customers",
      animation: "fadeInUp",
      delay: "300ms",
    },
    {
      icon: "icon-pin-2",
      count: 35000,
      suffix: "+",
      title: "Pickup & Drop",
      animation: "fadeInUp",
      delay: "400ms",
    },
  ];

  return (
    <section
      className="counter-one p-0 py-2"
      style={{
        position: "relative",
        width: "100%",
        maxWidth: "100%",
        overflowX: "clip",
      }}
    >
      <div className="container">
        <div className="row align-items-center">

          <div className="col-xl-6">
            <div className="counter-one__left">

              <div className="section-title text-left sec-title-animation animation-style1">

                <div className="section-title__tagline-box">

                  <div className="section-title__tagline-shape">
                    <img
                      src="/images/shapes/section-title-tagline-shape-2.png"
                      alt=""
                    />
                  </div>

                  <span className="section-title__tagline">
                    Our Journey in Numbers
                  </span>

                </div>

                <h2 className="section-title__title title-animation">
                  Pune Mumbai Cab Services
                </h2>

              </div>

              {/* <p className="counter-one__text">
                Pune Mumbai Cab Services is committed to
                delivering comfortable intercity journeys,
                reliable airport transfers and convenient
                daily cab services. With professional drivers,
                quality vehicles and flexible booking options,
                we make every Pune Mumbai journey comfortable
                and convenient.
              </p> */}

              <div className="counter-one__main-content">

                <ul className="list-unstyled counter-one__list">

                  {counterData.map((item, index) => (
                    <li
                      className={`wow ${item.animation}`}
                      data-wow-delay={item.delay}
                      data-wow-duration="1500ms"
                      key={index}
                    >

                      <div className="counter-one__single">

                        <div className="counter-one__shape-1"></div>
                        <div className="counter-one__shape-2"></div>

                        <div className="counter-one__single-inner">

                          <div className="counter-one__icon">
                            <span className={item.icon}></span>
                          </div>

                          <AnimatedCounter
                            target={item.count}
                            suffix={item.suffix}
                          />

                          <p className="counter-one__count-text">
                            {item.title}
                          </p>

                        </div>

                      </div>

                    </li>
                  ))}

                </ul>

              </div>

            </div>
          </div>

          <div className="col-xl-6">
            <div className="counter-one__right">

              <div className="counter-one__img-box">

                <div className="counter-one__img reveal">
                  <img
                    src="/images/ertiga.png"
                    alt="Maruti Ertiga Pune Mumbai Cab Services"
                    style={{
                      maxWidth: "100%",
                      height: "auto",
                    }}
                  />
                </div>

                <div className="counter-one__dot-2 float-bob-y">
                  <img
                    src="/images/shapes/counter-one-dot-2.png"
                    alt=""
                  />
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Counter;
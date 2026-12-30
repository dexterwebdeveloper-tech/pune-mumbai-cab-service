import React from "react";
import { Link } from "react-router-dom";
import "./BlogOne.css";

const blogData = [
  {
    image: "/images/keyword/1.jpg",
    category: "Pune to Mumbai",
    title: "Pune to Mumbai Cabs",
    description:
      "Book comfortable Pune to Mumbai cabs with professional drivers, doorstep pickup and flexible travel options.",
    link: "/pune-to-mumbai-cabs",
    icon: "fas fa-car-side",
  },
  {
    image: "/images/keyword/2.jpg",
    category: "Airport Transfers",
    title: "Pune to Mumbai Airport Cab",
    description:
      "Enjoy convenient Pune to Mumbai Airport cab services with scheduled pickup and comfortable airport transfers.",
    link: "/pune-to-mumbai-airport-cab",
    icon: "fas fa-plane",
  },
  {
    image: "/images/keyword/75.jpg",
    category: "Daily & Corporate",
    title: "Mumbai to Pune Daily Cabs",
    description:
      "Book Mumbai to Pune daily cabs for office travel, business meetings, family visits and regular journeys.",
    link: "/mumbai-to-pune-daily-cabs",
    icon: "fas fa-route",
  },
];

const BlogOne = () => {
  return (
    <section className="blog-one pmcs-service-blog p-0 py-2">

      <div className="blog-one__shape-1"></div>
      <div className="blog-one__shape-2"></div>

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
              Explore Our Cab Services
            </span>

          </div>

          <h2 className="section-title__title title-animation">
            Popular Pune Mumbai Cab Services
          </h2>

          <p className="pmcs-blog-intro">
            Explore our intercity cabs, airport transfers and
            daily travel services between Pune and Mumbai.
          </p>

        </div>

        <div className="pmcs-blog-grid">

          {blogData.map((blog, index) => (

            <article
              className="blog-one__single pmcs-blog-card"
              key={blog.link}
            >

              <div className="blog-one__img-box">

                <div className="blog-one__img">

                  <Link
                    to={blog.link}
                    aria-label={blog.title}
                    className="pmcs-blog-image-link"
                  >
                    <img
                      src={blog.image}
                      alt={blog.title}
                      loading="lazy"
                    />
                  </Link>

                  <div className="blog-one__tags">
                    <span>
                      <i className={blog.icon}></i>
                      {blog.category}
                    </span>
                  </div>

                </div>

                <div className="pmcs-blog-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

              </div>

              <div className="blog-one__content">

                <div className="pmcs-blog-service-label">

                  <i className="fas fa-map-marker-alt"></i>

                  <span>Pune Mumbai Cab Services</span>

                </div>

                <h3 className="blog-one__title">
                  <Link to={blog.link}>
                    {blog.title}
                  </Link>
                </h3>

                <div className="pmcs-blog-line"></div>

                <p className="blog-one__text">
                  {blog.description}
                </p>

                <div className="pmcs-blog-features">

                  <span>
                    <i className="fas fa-check-circle"></i>
                    AC Cabs
                  </span>

                  <span>
                    <i className="fas fa-check-circle"></i>
                    Doorstep Pickup
                  </span>

                </div>

                <Link
                  to={blog.link}
                  className="blog-one__read-more"
                >
                  <span>Explore Service</span>

                  <span className="pmcs-blog-arrow">
                    <i className="fas fa-arrow-right"></i>
                  </span>

                </Link>

              </div>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
};

export default BlogOne;
import React, { useState, useEffect, useCallback, useRef } from "react";
import "./Gallery.css";

const galleryImages = [
  
  { id: 1, image: "/images/gallery/16.jpeg", category: "Outstation" },
{ id: 2, image: "/images/gallery/2.jpeg", category: "Outstation" },
{ id: 3, image: "/images/gallery/3.jpeg", category: "Outstation" },
{ id: 4, image: "/images/gallery/4.jpeg", category: "Outstation" },
{ id: 5, image: "/images/gallery/5.jpeg", category: "Outstation" },
{ id: 6, image: "/images/gallery/6.jpeg", category: "Outstation" },
{ id: 7, image: "/images/gallery/7.jpeg", category: "Outstation" },
{ id: 8, image: "/images/gallery/8.jpeg", category: "Outstation" },
{ id: 9, image: "/images/gallery/9.jpeg", category: "Outstation" },
{ id: 10, image: "/images/gallery/10.jpeg", category: "Outstation" },
{ id: 11, image: "/images/gallery/11.jpeg", category: "Outstation" },
{ id: 12, image: "/images/gallery/12.jpeg", category: "Outstation" },
{ id: 13, image: "/images/gallery/13.jpeg", category: "Outstation" },
{ id: 14, image: "/images/gallery/14.jpeg", category: "Outstation" },
{ id: 15, image: "/images/gallery/15.jpeg", category: "Outstation" },
{
    id: 1,
    image: "/images/fleet/Swift-Dzire.jpg",
    title: "Maruti Suzuki Swift Dzire",
    category: "Sedan"
  },
  {
    id: 2,
    image: "/images/fleet/Maruti-Ertiga.jpg",
    title: "Maruti Suzuki Ertiga",
    category: "SUV"
  },
  {
    id: 3,
    image: "/images/fleet/Innova-Crysta.jpg",
    title: "Toyota Innova Crysta",
    category: "Premium"
  },
  {
    id: 4,
    image: "/images/fleet/Innova.jpg",
    title: "Toyota Innova",
    category: "Premium"
  },
  {
    id: 5,
    image: "/images/fleet/Toyota-Rumion.jpg",
    title: "Toyota Rumion",
    category: "SUV"
  },
  {
    id: 6,
    image: "/images/fleet/Kia-Carens.jpg",
    title: "Kia Carens",
    category: "SUV"
  },
  {
    id: 7,
    image: "/images/fleet/Tempo-Traveller.jpg",
    title: "Tempo Traveller",
    category: "Traveller"
  },
  {
    id: 8,
    image: "/images/fleet/Urbania-Bus.jpg",
    title: "Force Urbania",
    category: "Traveller"
  },
  {
    id: 9,
    image: "/images/fleet/Mini-Bus.jpg",
    title: "Mini Bus",
    category: "Bus"
  },
  // {
  //   id: 10,
  //   image: "/images/gallery/mumbai-airport.jpg",
  //   title: "Mumbai Airport Cab Service",
  //   category: "Airport"
  // },
  // {
  //   id: 11,
  //   image: "/images/gallery/pune-airport.jpg",
  //   title: "Pune Airport Cab Service",
  //   category: "Airport"
  // },
  // {
  //   id: 12,
  //   image: "/images/gallery/pune-mumbai-cab.jpg",
  //   title: "Pune to Mumbai Cab Service",
  //   category: "Outstation"
  // },
  // {
  //   id: 13,
  //   image: "/images/gallery/1.jpeg",
  //   category: "Outstation"
  // }
];

const categories = [
  "All",
  "Sedan",
  "SUV",
  "Premium",
  "Airport",
  "Outstation"
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(null);
  const [slideDirection, setSlideDirection] = useState("next");

  const touchStart = useRef(null);
  const closeButtonRef = useRef(null);
  const lastFocusedElement = useRef(null);
  const lightboxRef = useRef(null);

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter(
          (item) => item.category === activeCategory
        );

  const totalImages = filteredImages.length;
  const isOpen = activeIndex !== null;

  const currentImage = isOpen
    ? filteredImages[activeIndex]
    : null;

  const openGallery = (index) => {
    lastFocusedElement.current = document.activeElement;
    setSlideDirection("next");
    setActiveIndex(index);
  };

  const closeGallery = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const nextImage = useCallback(() => {
    if (!totalImages) return;

    setSlideDirection("next");

    setActiveIndex((previous) =>
      previous === null
        ? null
        : (previous + 1) % totalImages
    );
  }, [totalImages]);

  const previousImage = useCallback(() => {
    if (!totalImages) return;

    setSlideDirection("previous");

    setActiveIndex((previous) =>
      previous === null
        ? null
        : (previous - 1 + totalImages) % totalImages
    );
  }, [totalImages]);

  const changeCategory = (category) => {
    setActiveIndex(null);
    setActiveCategory(category);
  };

  const selectThumbnail = (index) => {
    setSlideDirection(
      index >= activeIndex ? "next" : "previous"
    );

    setActiveIndex(index);
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      lastFocusedElement.current?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyboard = (event) => {
      if (event.key === "Escape") {
        closeGallery();
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        nextImage();
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        previousImage();
      }

      if (event.key === "Tab") {
        const focusableElements =
          lightboxRef.current?.querySelectorAll(
            'button:not([disabled]), a[href], [tabindex="0"]'
          );

        if (!focusableElements?.length) return;

        const first = focusableElements[0];
        const last =
          focusableElements[focusableElements.length - 1];

        if (
          event.shiftKey &&
          document.activeElement === first
        ) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyboard);

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyboard
      );
    };
  }, [isOpen, closeGallery, nextImage, previousImage]);

  useEffect(() => {
    if (!isOpen) return;

    const activeThumbnail =
      lightboxRef.current?.querySelector(
        ".pmg-thumbnail.active"
      );

    activeThumbnail?.scrollIntoView({
      behavior: "auto",
      block: "nearest",
      inline: "nearest"
    });
  }, [activeIndex, isOpen]);

  const handleTouchStart = (event) => {
    touchStart.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY
    };
  };

  const handleTouchEnd = (event) => {
    if (!touchStart.current) return;

    const distanceX =
      touchStart.current.x -
      event.changedTouches[0].clientX;

    const distanceY =
      touchStart.current.y -
      event.changedTouches[0].clientY;

    if (
      Math.abs(distanceX) > 50 &&
      Math.abs(distanceX) > Math.abs(distanceY)
    ) {
      if (distanceX > 0) {
        nextImage();
      } else {
        previousImage();
      }
    }

    touchStart.current = null;
  };

  return (




   <>
   
   
   
   
     <section className="page-header">
      <div
        className="page-header__bg"
        style={{
          backgroundImage: "url(/images/page-header-bg.jpeg)",
        }}
      ></div>
      <div className="container">
        <div className="page-header__inner">
          <h3>Gallery</h3>
        </div>
      </div>
    </section>


    <div className="pmg-page">


      <main className="pmg-main">
        <div className="pmg-container">

          <div className="pmg-section-heading">

            <span>
              <i className="fas fa-images" aria-hidden="true" />
              OUR VEHICLES & TRAVEL COLLECTION
            </span>

            <h2>
              Pune Mumbai Cab Service <strong>Gallery</strong>
            </h2>

            <p>
              Browse our vehicle collection and travel
              photographs. Select any image to view it
              in full size.
            </p>

          </div>

          <div
            className="pmg-filters"
            aria-label="Gallery categories"
          >
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={`pmg-filter-btn ${
                  activeCategory === category ? "active" : ""
                }`}
                aria-pressed={activeCategory === category}
                onClick={() => changeCategory(category)}
              >
                <i
                  className={
                    category === "All"
                      ? "fas fa-th-large"
                      : category === "Airport"
                      ? "fas fa-plane"
                      : category === "Outstation"
                      ? "fas fa-route"
                      : "fas fa-car"
                  }
                  aria-hidden="true"
                />

                {category === "All" ? "All Images" : category}
              </button>
            ))}
          </div>

          <div className="pmg-gallery-info">

            <span>
              <i className="fas fa-images" aria-hidden="true" />
              {" "}{totalImages} Images Available
            </span>

            <span>
              <i className="fas fa-search-plus" aria-hidden="true" />
              {" "}Click Image to Expand
            </span>

          </div>

          <div className="pmg-gallery-grid">

            {filteredImages.map((item, index) => (
              <button
                type="button"
                className="pmg-gallery-card"
                key={item.id}
                onClick={() => openGallery(index)}
                aria-label={`View ${item.title}`}
              >

                <div className="pmg-image-wrap">

                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    width="400"
                    height="280"
                  />

                  <span className="pmg-image-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="pmg-image-category">
                    {item.category}
                  </span>

                  <div className="pmg-image-overlay">

                    <span className="pmg-zoom-icon">
                      <i
                        className="fas fa-search-plus"
                        aria-hidden="true"
                      />
                    </span>

                    <span>View Image</span>

                  </div>

                </div>

                <div className="pmg-card-content">

                  <div className="pmg-card-text">

                    <span>OUR COLLECTION</span>

                    <h3>{item.title}</h3>

                    <span className="pmg-card-line" />

                  </div>

                  <span className="pmg-card-arrow">
                    <i
                      className="fas fa-arrow-right"
                      aria-hidden="true"
                    />
                  </span>

                </div>

              </button>
            ))}

          </div>

        </div>
      </main>

      <section className="pmg-footer">

        <div className="pmg-container pmg-footer-inner">

          <div>

            <span className="pmg-footer-label">
              <i className="fas fa-car" aria-hidden="true" />
              PUNE MUMBAI CAB SERVICE
            </span>

            <h2>Choose Your Cab. Enjoy Your Journey.</h2>

            <p>
              Book your preferred vehicle for Pune to Mumbai,
              Mumbai to Pune, airport transfers, corporate
              transportation and comfortable outstation travel.
            </p>

          </div>

          <a
            href="tel:+919850922035"
            className="pmg-footer-button"
          >
            <i className="fas fa-phone-alt" aria-hidden="true" />
            Book Your Cab
            <i className="fas fa-arrow-right" aria-hidden="true" />
          </a>

        </div>

      </section>

      {isOpen && currentImage && (

        <div
          className="pmg-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pmg-lightbox-title"
          ref={lightboxRef}
          onClick={closeGallery}
        >

          <div
            className="pmg-lightbox-inner"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="pmg-lightbox-header">

              <div className="pmg-lightbox-brand">

                <i
                  className="fas fa-images"
                  aria-hidden="true"
                />

                <div>
                  <strong>Pune Mumbai Cab Service</strong>
                  <span>Image Gallery</span>
                </div>

              </div>

              <div
                className="pmg-lightbox-counter"
                aria-live="polite"
              >
                {String(activeIndex + 1).padStart(2, "0")}
                {" / "}
                {String(totalImages).padStart(2, "0")}
              </div>

              <button
                type="button"
                className="pmg-close-button"
                onClick={closeGallery}
                ref={closeButtonRef}
                aria-label="Close gallery"
              >
                <i className="fas fa-times" aria-hidden="true" />
              </button>

            </div>

            <div
              className="pmg-lightbox-stage"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={() => {
                touchStart.current = null;
              }}
            >

              <button
                type="button"
                className="pmg-slide-button pmg-prev-button"
                onClick={previousImage}
                disabled={totalImages < 2}
                aria-label="Previous image"
              >
                <i
                  className="fas fa-chevron-left"
                  aria-hidden="true"
                />
              </button>

              <div className="pmg-lightbox-image">

                <img
                  key={currentImage.id}
                  src={currentImage.image}
                  alt={currentImage.title}
                  className={
                    slideDirection === "next"
                      ? "pmg-slide-next"
                      : "pmg-slide-previous"
                  }
                  draggable="false"
                />

              </div>

              <button
                type="button"
                className="pmg-slide-button pmg-next-button"
                onClick={nextImage}
                disabled={totalImages < 2}
                aria-label="Next image"
              >
                <i
                  className="fas fa-chevron-right"
                  aria-hidden="true"
                />
              </button>

            </div>

            <div className="pmg-lightbox-caption">

              <span>{currentImage.category}</span>

              <h3 id="pmg-lightbox-title" aria-live="polite">
                {currentImage.title}
              </h3>

            </div>

            <div className="pmg-thumbnail-list">

              {filteredImages.map((item, index) => (
                <button
                  type="button"
                  key={item.id}
                  className={`pmg-thumbnail ${
                    activeIndex === index ? "active" : ""
                  }`}
                  onClick={() => selectThumbnail(index)}
                  aria-label={`View ${item.title}`}
                  aria-current={
                    activeIndex === index ? "true" : undefined
                  }
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                  />
                </button>
              ))}

            </div>

            <div className="pmg-lightbox-help">

              <span>
                <i
                  className="fas fa-arrows-alt-h"
                  aria-hidden="true"
                />
                {" "}Swipe or use arrow keys
              </span>

              <span>
                Press ESC to close
              </span>

            </div>

          </div>

        </div>

      )}

    </div>
   </>
  );
}
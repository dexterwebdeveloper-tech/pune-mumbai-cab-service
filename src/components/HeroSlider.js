import React from 'react';
import Carousel from './Carousel';
import Services from '../pages/Services';
import Process from '../pages/Process';
import Booking from '../pages/Booking';
import WhyChoose from '../pages/WhyChoose';
import Counter from '../pages/Counter';
import Listing from '../pages/Listing';
import Call from '../pages/Call';
import Testimonial from '../pages/Testimonial';
import FAQ from '../pages/FAQ';
import BlogOne from '../pages/BlogOne';
import About from './AboutSection';
import VideoSlider from './VideoSlider';

const HeroSection = () => {
  
  return (

    <div className="th-hero-wrapper hero-1" id="hero">
              {/* <Carousel/> */}
              <VideoSlider/>
              {/* <VideoSlider/> */}
              <Services/>
              <About/>
              <Process/>
              <Booking/>
              <WhyChoose/>
              <Counter/>
              <Listing/>
              <Call/>
              <Testimonial/>
              <FAQ/>
              <BlogOne/>  
    </div>
  );
};

export default HeroSection;

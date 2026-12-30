
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { serviceRoutes, cityLinks } from "./footerData";
import "./Footer.css";

const phone = "+919850922035";
const email = "booking@punemumbaicabservices.com";
const address = "Office No 2, Ingale Nagar, Shree Ganesh Heights, Behind Daulat Petrol Pump, Bhugaon, Pune, Maharashtra - 412115";
const mapQuery = encodeURIComponent(address);
const whatsapp = `https://wa.me/919850922035?text=${encodeURIComponent("Hello Pune Mumbai Cab Services, please share cab availability and fares for my journey.")}`;
const categories = ["All Services", "Pune to Mumbai", "Mumbai to Pune", "Airport Transfers", "Vehicle Rentals", "Daily & Corporate", "Local & Other"];
function categoryOf(title) {
  if (/airport|terminal/i.test(title)) return "Airport Transfers";
  if (/daily|corporate/i.test(title)) return "Daily & Corporate";
  if (/innova|ertiga|sedan|carens|dzire|urbania|fortuner|rumion/i.test(title)) return "Vehicle Rentals";
  if (/to Mumbai|Pune Mumbai|Pune Mulund|Pune to (Dadar|Bandra|Powai|Panvel|Navi Mumbai|Borivali|Kalyan|Mira Road|Vasai)/i.test(title)) return "Pune to Mumbai";
  if (/to Pune|Mumbai Pune/i.test(title)) return "Mumbai to Pune";
  return "Local & Other";
}
export default function Footer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All Services");
  const [limit, setLimit] = useState(12);
  const filtered = serviceRoutes.filter(({title}) => title.toLowerCase().includes(query.trim().toLowerCase()) && (category === "All Services" || categoryOf(title) === category));
  return (
    <footer className="pmf">
      <div className="pmf-container">
        <section className="pmf-cities">
          <header className="pmf-heading"><span>LOCAL CONNECTIONS · INTERCITY JOURNEYS</span><h2>From Your Neighbourhood <em>To Your Destination</em></h2><p>Explore pickup and drop locations across Pune, PCMC, Mumbai and Navi Mumbai.</p></header>
          <nav className="pmf-city-grid" aria-label="Cab service locations">
            {cityLinks.map(city => <Link key={city.name} to={city.to} className="pmf-city"><i className="fas fa-map-marker-alt" aria-hidden="true"/><span>{city.name}</span><i className="fas fa-arrow-up-right-from-square" aria-hidden="true"/></Link>)}
          </nav>
        </section>
        <section className="pmf-services">
          <div className="pmf-service-head"><header className="pmf-heading"><span>YOUR ROUTE, YOUR RIDE</span><h2>Discover Our <em>Cab Network</em></h2><p>Find your preferred cab route, airport transfer or vehicle rental.</p></header><label className="pmf-search"><i className="fas fa-search" aria-hidden="true"/><input type="search" aria-label="Search cab services" placeholder="Search routes or vehicles" value={query} onChange={e=>{setQuery(e.target.value);setLimit(12);}}/></label></div>
          <div className="pmf-filters">{categories.map(c=><button type="button" key={c} aria-pressed={category===c} className={category===c?"pmf-active":""} onClick={()=>{setCategory(c);setLimit(12);}}>{c}</button>)}</div>
          <p className="pmf-count" aria-live="polite">Showing {Math.min(limit,filtered.length)} of {filtered.length} matching services · {serviceRoutes.length} total routes</p>
          <nav className="pmf-route-grid" aria-label="Cab services">{filtered.map((route,index)=><Link key={route.to} to={route.to} className="pmf-route" hidden={index>=limit}><span className="pmf-route-icon"><i className="fas fa-route" aria-hidden="true"/></span><span className="pmf-route-text"><small>{categoryOf(route.title)}</small><strong>{route.title}</strong></span><span className="pmf-arrow" aria-hidden="true">›</span></Link>)}</nav>
          {!filtered.length && <p className="pmf-empty">No matching services. Try another search.</p>}
          <div className="pmf-more">{limit<filtered.length && <><button type="button" onClick={()=>setLimit(n=>n+12)}>Show More Services +</button><button type="button" onClick={()=>setLimit(filtered.length)}>View All</button></>}{limit>12 && <button type="button" onClick={()=>setLimit(12)}>Show Less</button>}</div>
        </section>
        <section className="pmf-contact"><header className="pmf-heading"><span>BOOK YOUR NEXT JOURNEY</span><h2>Connect With <em>Pune Mumbai Cab Services</em></h2><p>Speak with our team for cab fares, vehicle options and travel enquiries.</p></header>
          <div className="pmf-contact-grid"><article className="pmf-info"><img src="/images/logo.jpg" alt="Pune Mumbai Cab Services logo"/><h3>Pune Mumbai Cab Services</h3><p>One-way cabs, daily intercity journeys, airport pickups and round-trip travel.</p><div className="pmf-detail"><i className="fas fa-map-marker-alt"/><div><strong>Our Office</strong><address>{address}</address></div></div><div className="pmf-detail"><i className="fas fa-phone"/><div><strong>Cab Booking</strong><a href={`tel:${phone}`}>+91 9850922035</a></div></div><div className="pmf-detail"><i className="fas fa-envelope"/><div><strong>Email Us</strong><a href={`mailto:${email}`}>{email}</a></div></div><div className="pmf-detail"><i className="fas fa-globe"/><div><strong>Official Website</strong><a href="https://www.punemumbaicabservices.com/">www.punemumbaicabservices.com</a></div></div><div className="pmf-actions"><a href={`tel:${phone}`}>Call Now</a><a href={whatsapp} target="_blank" rel="noopener noreferrer"><i className="fab fa-whatsapp"/> WhatsApp</a></div></article>
          <article className="pmf-map"><div><h3>Find Our Bhugaon Office</h3><a href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`} target="_blank" rel="noopener noreferrer">Open in Maps ↗</a></div><iframe title="Bhugaon office address map" src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"/></article></div>
          <div className="pmf-cta"><div><h3>Two Cities. One Comfortable Journey.</h3><p>Share your pickup location, destination and travel date with our team.</p></div><a href={whatsapp} target="_blank" rel="noopener noreferrer"><i className="fab fa-whatsapp"/> Enquire on WhatsApp</a></div>
        </section>
      </div>
      <div className="pmf-copyright">All Rights Reserved © <strong>Pune Mumbai Cab Services</strong> {new Date().getFullYear()} <span>Developed By <a href="https://www.dexterintelligence.com/" target="_blank" rel="noopener noreferrer">Dexter Intelligence</a> | Hosted By <a href="https://www.urvahosting.com/" target="_blank" rel="noopener noreferrer">Urva Hosting</a></span></div>
    </footer>
  );
}


// import React from "react";
// import { Link } from "react-router-dom";
// const Footer = () => {
//   return (
//     <footer className="footer footer-four pt-4 m-0 p-0">
//       {/* Footer Top */}
//       <div className="footer-top aos" data-aos="fade-up p-0 m-0 w-100">
//         <div className="container m0 p-0">
//           <div className="row">
//             {/* Footer Contact */}
//        <div className="col-lg-3">
//   <div className="footer-contact footer-widget">
//     <div className="footer-logo mb-3">
//       <img src="/images/logo.jpg" className="img-fluid aos" alt="logo" />
//     </div>

//     <div className="footer-contact-info">
//       <p className="text-white">
//         We offer a complete range of travel services including local cabs, outstation journeys, airport transfers, corporate travel, and customized packages for every travel need.
//       </p>

//       {/* Phone */}
//       <p className="d-flex align-items-center mb-2">
//         <i className="fas fa-phone-alt me-2" style={{ color: "#CF191F" }}></i>
//         <a href="tel:+919850922035 " style={{ color: "#fff", textDecoration: "none" }}>+91 9850922035 </a>
//       </p>
 
//       {/* Address */}
//       <p className="d-fle align-items-start text-dark">
        
//         <h6 className="text-dark"><i className="fas fa-map-marker-alt me-2 mt-1 text-dark" style={{ color: "#CF191F" }}></i>Yatra Setu Cabs</h6>
//         Office No 2, Ingale Nagar,
// Shree Ganesh Heights,
// Behind Daulat Petrol Pump,
// Bhugaon, Pune, Maharashtra - 412115.

//       </p>



      
//     </div>

  
//           <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d92193.03626174961!2d73.78907203674318!3d18.561482861162517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c15fbd7697a5%3A0x8e30fc921edd2023!2sGarudcabs%20%7C%20Best%20Cab%20Service%20in%20Pune!5e1!3m2!1sen!2sin!4v1787111736295!5m2!1sen!2sin" width="100%"
//             height="250" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>




//     <li className="d-flex gap-3">
//               <a href="https://www.instagram.com/garudcabs/" target="_blank" rel="noreferrer">
//                 <i className="fab fa-instagram text-white"></i>
//               </a>

//               <a href="https://www.facebook.com/people/Garudcabs/61556847939567/" target="_blank" rel="noreferrer">
//                 <i className="fab fa-facebook-f text-white"></i>
//               </a>

//               <a href="https://x.com/garudcabs/" target="_blank" rel="noreferrer">
//                 <i className="fab fa-twitter text-white"></i>
//               </a>

//                <a href="https://in.pinterest.com/garudcabs/" target="_blank" rel="noreferrer">
//                 <i className="fab fa-pinterest-p text-white"></i>
//               </a>
//             </li>
//   </div>
// </div>

//             {/* Footer Menus */}
//             <div className="col-lg-9">
//               <div className="row">
//                 <div className="col-lg-4 col-md-6">
//                   <div className="footer-widget footer-menu">
//                     <h5 className="footer-title">Our Services</h5>
//                     <ul  className="p-0">
            

// <li><Link to="/pune-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Cabs</Link></li>
// <li><Link to="/pune-to-mumbai-airport-cab"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Airport Cab</Link></li>
// <li><Link to="/pune-to-mumbai-international-airport-cab"><i className="fa fa-car darkcolor"></i> Pune to Mumbai International Airport Cab</Link></li>
// <li><Link to="/pune-to-mumbai-one-way-cab"><i className="fa fa-car darkcolor"></i> Pune to Mumbai One Way Cab</Link></li>
// <li><Link to="/pune-mumbai-car-hire"><i className="fa fa-car darkcolor"></i> Pune Mumbai Car Hire</Link></li>
// <li><Link to="/pune-to-mumbai-taxi-fare"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Taxi Fare</Link></li>
// <li><Link to="/pune-to-mumbai-online-cab-booking"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Online Cab Booking</Link></li>
// <li><Link to="/pimpri-chinchwad-to-mumbai-cab"><i className="fa fa-car darkcolor"></i> Pimpri Chinchwad to Mumbai Cab</Link></li>
// <li><Link to="/baner-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Baner to Mumbai Cabs</Link></li>
// <li><Link to="/hinjewadi-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Hinjewadi to Mumbai Cabs</Link></li>
// <li><Link to="/pimple-saudagar-to-mumbai-cab-service"><i className="fa fa-car darkcolor"></i> Pimple Saudagar to Mumbai Cab Service</Link></li>
// <li><Link to="/wakad-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Wakad to Mumbai Cabs</Link></li>
// <li><Link to="/hadapsar-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Hadapsar to Mumbai Cabs</Link></li>
// <li><Link to="/kalyani-nagar-to-mumbai-taxi"><i className="fa fa-car darkcolor"></i> Kalyani Nagar to Mumbai Taxi</Link></li>
// <li><Link to="/koregaon-park-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Koregaon Park to Mumbai Cabs</Link></li>
// <li><Link to="/kothrud-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Kothrud to Mumbai Cabs</Link></li>
// <li><Link to="/kharadi-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Kharadi to Mumbai Cabs</Link></li>
// <li><Link to="/shivajinagar-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Shivajinagar to Mumbai Cabs</Link></li>
// <li><Link to="/pune-to-mumbai-ertiga-cab"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Ertiga Cab</Link></li>
// <li><Link to="/pune-to-mumbai-innova-crysta-cabs"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Innova Crysta Cabs</Link></li>
// <li><Link to="/pune-to-mumbai-sedan-cab"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Sedan Cab</Link></li>
// <li><Link to="/kondhwa-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Kondhwa to Mumbai Cabs</Link></li>
// <li><Link to="/viman-nagar-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Viman Nagar to Mumbai Cabs</Link></li>
// <li><Link to="/katraj-to-mumbai-cab-service"><i className="fa fa-car darkcolor"></i> Katraj to Mumbai Cab Service</Link></li>
// <li><Link to="/pune-station-to-mumbai-cabs-service"><i className="fa fa-car darkcolor"></i> Pune Station to Mumbai Cabs Service</Link></li>
// <li><Link to="/boat-club-road-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Boat Club Road to Mumbai Cabs</Link></li>
// <li><Link to="/vishrantwadi-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Vishrantwadi to Mumbai Cabs</Link></li>
// <li><Link to="/alandi-to-mumbai-cabs-service"><i className="fa fa-car darkcolor"></i> Alandi to Mumbai Cabs Service</Link></li>
// <li><Link to="/wagholi-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Wagholi to Mumbai Cabs</Link></li>
// <li><Link to="/cab-service-in-pimpri-chinchwad"><i className="fa fa-car darkcolor"></i> Cab Service in Pimpri Chinchwad</Link></li>
// <li><Link to="/cheapest-cab-service-in-pune"><i className="fa fa-car darkcolor"></i> Cheapest Cab Service in Pune</Link></li>
// <li><Link to="/best-cab-service-in-pune"><i className="fa fa-car darkcolor"></i> Best Cab Service in Pune</Link></li>
// <li><Link to="/pune-to-mumbai-round-trip-cab-fare"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Round Trip Cab Fare</Link></li>
// <li><Link to="/pune-to-mumbai-cab-booking"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Cab Booking</Link></li>
// <li><Link to="/book-cab-from-pune-to-mumbai"><i className="fa fa-car darkcolor"></i> Book Cab from Pune to Mumbai</Link></li>
// <li><Link to="/pune-to-navi-mumbai-airport-cab"><i className="fa fa-car darkcolor"></i> Pune to Navi Mumbai Airport Cab</Link></li>
// <li><Link to="/pune-to-navi-mumbai-cab"><i className="fa fa-car darkcolor"></i> Pune to Navi Mumbai Cab</Link></li>
// <li><Link to="/pune-to-navi-mumbai-innova-crysta"><i className="fa fa-car darkcolor"></i> Pune to Navi Mumbai Innova Crysta</Link></li>
// <li><Link to="/pune-to-mumbai-airport-drop-innova"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Airport Drop Innova</Link></li>
// <li><Link to="/pune-to-panvel-cabs"><i className="fa fa-car darkcolor"></i> Pune to Panvel Cabs</Link></li>
// <li><Link to="/pune-mulund-cab-service"><i className="fa fa-car darkcolor"></i> Pune Mulund Cab Service</Link></li>
// <li><Link to="/pune-to-mumbai-darshan-cab"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Darshan Cab</Link></li>
// <li><Link to="/pune-to-mumbai-darshan-package"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Darshan Package</Link></li>
// <li><Link to="/pune-to-dadar-cab"><i className="fa fa-car darkcolor"></i> Pune to Dadar Cab</Link></li>
// <li><Link to="/pune-to-bandra-cab"><i className="fa fa-car darkcolor"></i> Pune to Bandra Cab</Link></li>
// <li><Link to="/pune-to-vasai-virar-cab"><i className="fa fa-car darkcolor"></i> Pune to Vasai & Virar Cab</Link></li>
// <li><Link to="/pune-to-powai-cab"><i className="fa fa-car darkcolor"></i> Pune to Powai Cab</Link></li>
// <li><Link to="/pune-mumbai-taxi-service"><i className="fa fa-car darkcolor"></i> Pune Mumbai Taxi Service</Link></li>
// <li><Link to="/one-way-cab-pune-to-mumbai"><i className="fa fa-car darkcolor"></i> One Way Cab Pune to Mumbai</Link></li>
// <li><Link to="/pune-to-mira-road-cab"><i className="fa fa-car darkcolor"></i> Pune to Mira Road Cab</Link></li>
// <li><Link to="/pune-to-mumbai-airport-return-cab"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Airport Return Cab</Link></li>
// <li><Link to="/pune-to-borivali-cab"><i className="fa fa-car darkcolor"></i> Pune to Borivali Cab</Link></li>
// <li><Link to="/pune-to-kalyan-cab"><i className="fa fa-car darkcolor"></i> Pune to Kalyan Cab</Link></li>
// <li><Link to="/taxi-from-pune-to-mumbai-airport"><i className="fa fa-car darkcolor"></i> Taxi From Pune to Mumbai Airport</Link></li>
// <li><Link to="/pune-to-mumbai-airport-innova-crysta"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Airport Innova Crysta</Link></li>
// <li><Link to="/pune-to-mumbai-airport-ertiga-cab"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Airport Ertiga Cab</Link></li>
// <li><Link to="/best-cab-service-pune-to-mumbai"><i className="fa fa-car darkcolor"></i> Best Cab Service Pune to Mumbai</Link></li>
// <li><Link to="/pune-airport-to-mumbai-airport-cab"><i className="fa fa-car darkcolor"></i> Pune Airport to Mumbai Airport Cab</Link></li>
// <li><Link to="/best-mumbai-to-pune-cab-service"><i className="fa fa-car darkcolor"></i> Best Mumbai to Pune Cab Service</Link></li>

//            </ul>
//                   </div>
//                 </div>
//                 <div className="col-lg-4 col-md-6">
//                   <div className="footer-widget footer-menu">
//                     <h5 className="footer-title">Our Services</h5>
//   <ul className="p-0">
                   
                   
                   
                   
// <li><Link to="/online-mumbai-to-pune-cab-booking"><i className="fa fa-car darkcolor"></i> Online Mumbai to Pune Cab Booking</Link></li>
// <li><Link to="/mumbai-to-pune-cabs"><i className="fa fa-car darkcolor"></i> Mumbai to Pune Cabs</Link></li>
// <li><Link to="/mumbai-airport-to-pune-cabs"><i className="fa fa-car darkcolor"></i> Mumbai Airport to Pune Cabs</Link></li>
// <li><Link to="/dadar-to-pune-cabs"><i className="fa fa-car darkcolor"></i> Dadar to Pune Cabs</Link></li>
// <li><Link to="/mumbai-to-pune-one-way-cab"><i className="fa fa-car darkcolor"></i> Mumbai to Pune One Way Cab</Link></li>
// <li><Link to="/andheri-to-pune-cabs"><i className="fa fa-car darkcolor"></i> Andheri to Pune Cabs</Link></li>
// <li><Link to="/bandra-to-pune-cabs"><i className="fa fa-car darkcolor"></i> Bandra to Pune Cabs</Link></li>
// <li><Link to="/santacruz-to-pune-cabs"><i className="fa fa-car darkcolor"></i> Santacruz to Pune Cabs</Link></li>
// <li><Link to="/mumbai-central-to-pune-cab"><i className="fa fa-car darkcolor"></i> Mumbai Central to Pune Cab</Link></li>
// <li><Link to="/borivali-to-pune-cabs"><i className="fa fa-car darkcolor"></i> Borivali to Pune Cabs</Link></li>
// <li><Link to="/mumbai-to-pimpri-chinchwad-cab"><i className="fa fa-car darkcolor"></i> Mumbai to Pimpri Chinchwad Cab</Link></li>
// <li><Link to="/navi-mumbai-to-pune-cab"><i className="fa fa-car darkcolor"></i> Navi Mumbai to Pune Cab</Link></li>
// <li><Link to="/mumbai-airport-to-pune-city-cab"><i className="fa fa-car darkcolor"></i> Mumbai Airport to Pune City Cab</Link></li>
// <li><Link to="/mumbai-to-pune-daily-cabs"><i className="fa fa-car darkcolor"></i> Mumbai to Pune Daily Cabs</Link></li>                   </ul>
//              <li><Link to="/mumbai-to-pune-online-cab"><i className="fa fa-car darkcolor"></i> Mumbai to Pune Online Cab</Link></li>
// <li><Link to="/mumbai-pune-cab-booking"><i className="fa fa-car darkcolor"></i> Mumbai Pune Cab Booking</Link></li>
// <li><Link to="/jogeshwari-to-pune-cab-service"><i className="fa fa-car darkcolor"></i> Jogeshwari to Pune Cab Service</Link></li>
// <li><Link to="/goregaon-to-pune-cab"><i className="fa fa-car darkcolor"></i> Goregaon to Pune Cab</Link></li>
// <li><Link to="/kandivali-to-pune-cab"><i className="fa fa-car darkcolor"></i> Kandivali to Pune Cab</Link></li>
// <li><Link to="/vile-parle-to-pune-cab-service"><i className="fa fa-car darkcolor"></i> Vile Parle to Pune Cab Service</Link></li>
// <li><Link to="/bhandup-to-pune-cabs"><i className="fa fa-car darkcolor"></i> Bhandup to Pune Cabs</Link></li>
// <li><Link to="/ghatkopar-to-pune-cab-service"><i className="fa fa-car darkcolor"></i> Ghatkopar to Pune Cab Service</Link></li>
// <li><Link to="/kurla-to-pune-taxi-service"><i className="fa fa-car darkcolor"></i> Kurla to Pune Taxi Service</Link></li>
// <li><Link to="/powai-mumbai-pune-cab-service"><i className="fa fa-car darkcolor"></i> Powai Mumbai Pune Cab Service</Link></li>
// <li><Link to="/chembur-to-pune-cab"><i className="fa fa-car darkcolor"></i> Chembur to Pune Cab</Link></li>
// <li><Link to="/terminal-1-2-3-mumbai-airport-to-pune-cab"><i className="fa fa-car darkcolor"></i> Terminal 1,2,3 Mumbai Airport to Pune Cab</Link></li>
// <li><Link to="/thane-to-pune-cabs"><i className="fa fa-car darkcolor"></i> Thane to Pune Cabs</Link></li>
// <li><Link to="/vikhroli-to-pune-cab-services"><i className="fa fa-car darkcolor"></i> Vikhroli to Pune Cab Services</Link></li>
// <li><Link to="/mumbai-to-pune-innova-crysta-cab"><i className="fa fa-car darkcolor"></i> Mumbai to Pune Innova Crysta Cab</Link></li>
// <li><Link to="/mumbai-airport-to-pune-ertiga-on-rent"><i className="fa fa-car darkcolor"></i> Mumbai Airport to Pune Ertiga on Rent</Link></li>
// <li><Link to="/mumbai-airport-car-rental"><i className="fa fa-car darkcolor"></i> Mumbai Airport Car Rental</Link></li>
// <li><Link to="/panvel-to-pune-cab"><i className="fa fa-car darkcolor"></i> Panvel to Pune Cab</Link></li>
// <li><Link to="/church-gate-to-pune-cab-service"><i className="fa fa-car darkcolor"></i> Church Gate to Pune Cab Service</Link></li>
// <li><Link to="/byculla-to-pune-cab-service"><i className="fa fa-car darkcolor"></i> Byculla to Pune Cab Service</Link></li>
// <li><Link to="/vashi-to-pune-cabs"><i className="fa fa-car darkcolor"></i> Vashi to Pune Cabs</Link></li>
// <li><Link to="/kharghar-to-pune-cabs"><i className="fa fa-car darkcolor"></i> Kharghar to Pune Cabs</Link></li>
// <li><Link to="/mankhurd-to-pune-cab"><i className="fa fa-car darkcolor"></i> Mankhurd to Pune Cab</Link></li>
// <li><Link to="/pune-mumbai-daily-cab-service"><i className="fa fa-car darkcolor"></i> Pune Mumbai Daily Cab Service</Link></li>
// <li><Link to="/one-way-taxi-mumbai-to-pune"><i className="fa fa-car darkcolor"></i> One Way Taxi Mumbai to Pune</Link></li>
// <li><Link to="/innova-crysta-on-rent-in-pune"><i className="fa fa-car darkcolor"></i> Innova Crysta on Rent in Pune</Link></li>
// <li><Link to="/ertiga-cab-booking-in-pune"><i className="fa fa-car darkcolor"></i> Ertiga Cab Booking in Pune</Link></li>
// <li><Link to="/kia-carens-on-rent-in-pune"><i className="fa fa-car darkcolor"></i> Kia Carens On Rent in Pune</Link></li>
// <li><Link to="/swift-dzire-on-rent-in-pune"><i className="fa fa-car darkcolor"></i> Swift Dzire On Rent in Pune</Link></li>
// <li><Link to="/sedan-cabs-booking-in-pune"><i className="fa fa-car darkcolor"></i> Sedan Cabs Booking in Pune</Link></li>
// <li><Link to="/force-urbania-on-rent-in-pune"><i className="fa fa-car darkcolor"></i> Force Urbania On Rent in Pune</Link></li>
// <li><Link to="/fortuner-on-rent-in-pune"><i className="fa fa-car darkcolor"></i> Fortuner On Rent in Pune</Link></li>
// <li><Link to="/mira-road-to-pune-cab"><i className="fa fa-car darkcolor"></i> Mira Road to Pune Cab</Link></li>
// <li><Link to="/dahisar-to-pune-cabs"><i className="fa fa-car darkcolor"></i> Dahisar to Pune Cabs</Link></li>
// <li><Link to="/mahim-to-pune-cab-service"><i className="fa fa-car darkcolor"></i> Mahim to Pune Cab Service</Link></li>
// <li><Link to="/malad-to-pune-cab"><i className="fa fa-car darkcolor"></i> Malad to Pune Cab</Link></li>
// <li><Link to="/navi-mumbai-airport-cab-service"><i className="fa fa-car darkcolor"></i> Navi Mumbai Airport Cab Service</Link></li>
// <li><Link to="/mumbai-airport-cab-service"><i className="fa fa-car darkcolor"></i> Mumbai Airport Cab Service</Link></li>
// <li><Link to="/mumbai-to-pune-airport-cabs"><i className="fa fa-car darkcolor"></i> Mumbai to Pune Airport Cabs</Link></li>
// <li><Link to="/magarpatta-city-to-mumbai-cab-service"><i className="fa fa-car darkcolor"></i> Magarpatta City to Mumbai Cab Service</Link></li>
// <li><Link to="/amanora-park-town-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Amanora Park Town to Mumbai Cabs</Link></li>
// <li><Link to="/kalyani-nagar-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Kalyani Nagar to Mumbai Cabs</Link></li>
// <li><Link to="/yerawada-to-mumbai-cab-service"><i className="fa fa-car darkcolor"></i> Yerawada to Mumbai Cab Service</Link></li>
// <li><Link to="/mundhwa-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Mundhwa to Mumbai Cabs</Link></li>
// <li><Link to="/lohegaon-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Lohegaon to Mumbai Cabs</Link></li>
// <li><Link to="/dhanori-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Dhanori to Mumbai Cabs</Link></li>
// <li><Link to="/keshav-nagar-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Keshav Nagar to Mumbai Cabs</Link></li>
// <li><Link to="/pune-airport-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Pune Airport to Mumbai Cabs</Link></li>
// <li><Link to="/shivaji-nagar-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Shivaji Nagar to Mumbai Cabs</Link></li>
// <li><Link to="/deccan-gymkhana-to-mumbai-cab-service"><i className="fa fa-car darkcolor"></i> Deccan Gymkhana to Mumbai Cab Service</Link></li>
// <li><Link to="/swargate-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Swargate to Mumbai Cabs</Link></li>

//                   </div>
//                 </div>
//                 <div className="col-lg-4 col-md-6">
//                   <div className="footer-widget footer-menu">
//                     <h5 className="footer-title">Our Services</h5>
//                     <ul className="p-0">




// <li><Link to="/pune-railway-station-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Pune Railway Station to Mumbai Cabs</Link></li>
// <li><Link to="/camp-pune-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Camp Pune to Mumbai Cabs</Link></li>
// <li><Link to="/sadashiv-peth-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Sadashiv Peth to Mumbai Cabs</Link></li>
// <li><Link to="/karve-nagar-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Karve Nagar to Mumbai Cabs</Link></li>
// <li><Link to="/sinhagad-road-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Sinhagad Road to Mumbai Cabs</Link></li>
// <li><Link to="/dhayari-to-mumbai-cab-service"><i className="fa fa-car darkcolor"></i> Dhayari to Mumbai Cab Service</Link></li>
// <li><Link to="/katraj-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Katraj to Mumbai Cabs</Link></li>
// <li><Link to="/nibm-road-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> NIBM Road to Mumbai Cabs</Link></li>
// <li><Link to="/undri-to-mumbai-cab-service"><i className="fa fa-car darkcolor"></i> Undri to Mumbai Cab Service</Link></li>
// <li><Link to="/pimpri-chinchwad-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Pimpri Chinchwad to Mumbai Cabs</Link></li>
// <li><Link to="/chinchwad-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Chinchwad to Mumbai Cabs</Link></li>
// <li><Link to="/nigdi-to-mumbai-cab"><i className="fa fa-car darkcolor"></i> Nigdi to Mumbai Cab</Link></li>
// <li><Link to="/akurdi-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Akurdi to Mumbai Cabs</Link></li>
// <li><Link to="/ravet-to-mumbai-cab-service"><i className="fa fa-car darkcolor"></i> Ravet to Mumbai Cab Service</Link></li>
// <li><Link to="/kiwale-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Kiwale to Mumbai Cabs</Link></li>
// <li><Link to="/moshi-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Moshi to Mumbai Cabs</Link></li>
// <li><Link to="/chakan-to-mumbai-cabs"><i className="fa fa-car darkcolor"></i> Chakan to Mumbai Cabs</Link></li>
// <li><Link to="/charholi-to-mumbai-cab"><i className="fa fa-car darkcolor"></i> Charholi to Mumbai Cab</Link></li>
// <li><Link to="/pune-to-mumbai-airport-taxi"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Airport Taxi</Link></li>
// <li><Link to="/pune-to-mumbai-airport-cab-service"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Airport Cab Service</Link></li>
// <li><Link to="/pune-to-mumbai-airport-taxi-service"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Airport Taxi Service</Link></li>
// <li><Link to="/pune-to-mumbai-airport-drop-cab"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Airport Drop Cab</Link></li>
// <li><Link to="/pune-to-mumbai-airport-terminal-1-cab"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Airport Terminal 1 Cab</Link></li>
// <li><Link to="/pune-to-mumbai-airport-terminal-2-cab"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Airport Terminal 2 Cab</Link></li>
// <li><Link to="/pune-to-mumbai-airport-one-way-cab"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Airport One Way Cab</Link></li>
// <li><Link to="/pune-to-mumbai-airport-cab-fare"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Airport Cab Fare</Link></li>
// <li><Link to="/pune-to-mumbai-airport-taxi-charges"><i className="fa fa-car darkcolor"></i> Pune to Mumbai Airport Taxi Charges</Link></li>
// <li><Link to="/pune-to-navi-mumbai-international-airport-taxi"><i className="fa fa-car darkcolor"></i> Pune to Navi Mumbai International Airport Taxi</Link></li>
// <li><Link to="/24-hours-pune-to-mumbai-airport-cab-service"><i className="fa fa-car darkcolor"></i> 24 Hours Pune to Mumbai Airport Cab Service</Link></li>
// <li><Link to="/cab-services-in-bhugaon-pune"><i className="fa fa-car darkcolor"></i> Cab Services in Bhugaon Pune</Link></li>
// <li><Link to="/cab-services-in-bavdhan-pune"><i className="fa fa-car darkcolor"></i> Cab Services in Bavdhan Pune</Link></li>





// <li><Link to="/mumbai-to-pune-taxi"><i className="fa fa-car darkcolor"></i> Mumbai to Pune Taxi</Link></li>
// <li><Link to="/mumbai-to-pune-taxi-service"><i className="fa fa-car darkcolor"></i> Mumbai to Pune Taxi Service</Link></li>
// <li><Link to="/mumbai-to-pune-one-way-taxi"><i className="fa fa-car darkcolor"></i> Mumbai to Pune One Way Taxi</Link></li>
// <li><Link to="/mumbai-to-pune-car-rental"><i className="fa fa-car darkcolor"></i> Mumbai to Pune Car Rental</Link></li>
// <li><Link to="/mumbai-to-pune-car-hire"><i className="fa fa-car darkcolor"></i> Mumbai to Pune Car Hire</Link></li>
// <li><Link to="/mumbai-to-pune-cab-fare"><i className="fa fa-car darkcolor"></i> Mumbai to Pune Cab Fare</Link></li>
// <li><Link to="/mumbai-to-pune-taxi-fare"><i className="fa fa-car darkcolor"></i> Mumbai to Pune Taxi Fare</Link></li>
// <li><Link to="/mumbai-to-pune-cab-charges"><i className="fa fa-car darkcolor"></i> Mumbai to Pune Cab Charges</Link></li>
// <li><Link to="/cheapest-cab-from-mumbai-to-pune"><i className="fa fa-car darkcolor"></i> Cheapest Cab from Mumbai to Pune</Link></li>
// <li><Link to="/best-cab-service-from-mumbai-to-pune"><i className="fa fa-car darkcolor"></i> Best Cab Service from Mumbai to Pune</Link></li>
// <li><Link to="/mumbai-to-pune-daily-cab-service"><i className="fa fa-car darkcolor"></i> Mumbai to Pune Daily Cab Service</Link></li>
// <li><Link to="/mumbai-pune-daily-taxi-service"><i className="fa fa-car darkcolor"></i> Mumbai Pune Daily Taxi Service</Link></li>
// <li><Link to="/mumbai-to-pune-drop-cab-service"><i className="fa fa-car darkcolor"></i> Mumbai to Pune Drop Cab Service</Link></li>
// <li><Link to="/mumbai-to-pune-online-cab-booking"><i className="fa fa-car darkcolor"></i> Mumbai to Pune Online Cab Booking</Link></li>
// <li><Link to="/mumbai-to-pune-early-morning-cab"><i className="fa fa-car darkcolor"></i> Mumbai to Pune Early Morning Cab</Link></li>
// <li><Link to="/mumbai-to-pune-corporate-cab-service"><i className="fa fa-car darkcolor"></i> Mumbai to Pune Corporate Cab Service</Link></li>
// <li><Link to="/mumbai-to-pune-doorstep-pickup-cab"><i className="fa fa-car darkcolor"></i> Mumbai to Pune Doorstep Pickup Cab</Link></li>
// <li><Link to="/mumbai-to-pune-round-trip-cab"><i className="fa fa-car darkcolor"></i> Mumbai to Pune Round Trip Cab</Link></li>
// <li><Link to="/panvel-airport-to-pune-cab"><i className="fa fa-car darkcolor"></i> Panvel Airport to Pune Cab</Link></li>
// <li><Link to="/navi-mumbai-airport-to-pune-cab"><i className="fa fa-car darkcolor"></i> Navi Mumbai Airport to Pune Cab</Link></li>
// <li><Link to="/navi-mumbai-international-airport-to-pune-cab"><i className="fa fa-car darkcolor"></i> Navi Mumbai International Airport to Pune Cab</Link></li>

// </ul>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Footer Bottom */}
//       <div className="footer-bottom">
//         <div className="container">
//           <div className="copyright">
//             <div className="row align-items-center row-gap-3 text-center">
//               <div className="col-12">
//                   <p className="copyright-text text-white">
//               All Rights Reserved &copy;  <span className="darkcolorrr">Yatra Setu Cabs</span> <span id="date">{new Date().getFullYear()}</span>{' '}
//                 <span href="#"> Developed By </span> <a href="https://www.dexterintelligence.com/" className='d-inline' target="_blank" rel="noopener noreferrer">
//                 <span className="darkcolorrr">&nbsp;Dexter Intelligence</span>
//               </a> | Hosted By <a href="https://www.urvahosting.com/" className='d-inline ' target="_blank" rel="noopener noreferrer">
//                 <span className="darkcolorrr">&nbsp;Urva Hosting</span>
//               </a>
//               </p>
//               </div>
              
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;



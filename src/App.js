
import './App.css';
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import "@fortawesome/fontawesome-free/css/all.min.css";
import Header from './components/Header';
import Footer from './components/Footer';
import HeroSection from './components/HeroSlider';
import Punetomumbaicabs from './pages/Pune to Mumbai Cabs';
import Punetomumbaiairportcab from './pages/Pune to Mumbai Airport Cab';
import Punetomumbaiinternatinal from './pages/Pune to Mumbai International Airport Cab';
import Punetomumbaionewaycab from './pages/Pune to Mumbai One Way Cab';
import Punemumbaicarhire from './pages/Pune Mumbai Car Hire ';
import Punetomumbaitaxifare from './pages/Pune to Mumbai Taxi Fare';
import Punetomumbaionlinecab from './pages/Pune to Mumbai Online Cab Booking';
import Pimprichichwadtomumbai from './pages/Pimpri Chinchwad to Mumbai Cab';
import Banertomumbaicabs from './pages/Baner to Mumbai Cabs';
import Hinjwaditomumbaicab from './pages/Hinjewadi to Mumbai Cabs';
import Pimplesaudagartomumbai from './pages/Pimple Saudagar to Mumbai Cab Service';
import Wakadtomumaicabs from './pages/Wakad to Mumbai Cabs';
import Hadapsartomumbaicabs from './pages/Hadapsar to Mumbai Cabs';
import Kalyaninagartomumbaitaxi from './pages/Kalyani Nagar to Mumbai Taxi';
import Koregaonparktomumbaicabs from './pages/Koregaon Park to Mumbai Cabs';
import Kothrudtomumbaicabs from './pages/Kothrud to Mumbai Cabs';
import Kharaditomumbaicabs from './pages/Kharadi to Mumbai Cabs';
import Shivajinagaratomumbaicabs from './pages/Shivajinagar to Mumbai Cabs';
import Punetomumbaiertigacab from './pages/Pune to Mumbai Ertiga Cab';
import Punetomumbaiinnovacrysta from './pages/Pune to Mumbai Innova Crysta Cabs';
import Punetomumbaisedancab from './pages/Pune to Mumbai Sedan Cab';
import Kondhwatomumaicabs from './pages/Kondhwa to Mumbai Cabs';
import Vimannagartomumbaicabs from './pages/Viman Nagar to Mumbai Cabs';
import Katrajtomumbaicabservice from './pages/Katraj to Mumbai Cab Service';
import Punestationtomumbaicabs from './pages/Pune Station to Mumbai Cabs Service';
import Boatclubroadtomumba from './pages/Boat Club Road to Mumbai Cabs';
import Vishrantwaditomumbaicabs from './pages/Vishrantwadi to Mumbai Cabs';
import Alanditomumbaicabs from './pages/Alandi to Mumbai Cabs Service';
import Contact from './components/Contact';
import Wagholitomumbaicabs from './pages/Wagholi to Mumbai Cabs';
import Cabserviceinpimprchichwad from './pages/Cab Service in Pimpri Chinchwad';
import Cheapestcabsserviceinpune from './pages/Cheapest Cab Service in Pune';
import Bestcabserviceinpune from './pages/Best Cab Service in Pune';
import Punetomumbaroundtripcab from './pages/Pune to Mumbai Round Trip Cab Fare';
import Punetomumbaicabbooking from './pages/Pune to Mumbai Cab Booking';
import Bookcabfrompunetomumbai from './pages/Book Cab from Pune to Mumbai';
import Punetonavimumbaiairport from './pages/Pune to Navi Mumbai Airport Cab';
import Punetonavimumbaicab from './pages/Pune to Navi Mumbai Cab';
import Punetonavimumbaiinnova from './pages/Pune to Navi Mumbai Innova Crysta';
import Punetomumbaiairportdropinnova from './pages/Pune to Mumbai Airport Drop Innova';
import Punetopanvelcabs from './pages/Pune to Panvel Cabs';
import Punemuundcabservice from './pages/Pune Mulund Cab Service';
import Punetomumbaidarshancab from './pages/Pune to Mumbai Darshan Cab';
import Punetomumbaidarshanpackages from './pages/Pune to Mumbai Darshan Package';
import Punetodadarcabs from './pages/Pune to Dadar Cab';
import Punetobadracabs from './pages/Pune to Bandra Cab';
import Punetovasaivirrar from './pages/Pune to Vasai & Virar Cab';
import Punetopowaicab from './pages/Pune to Powai Cab';
import Punemumbaitaxiservice from './pages/Pune Mumbai Taxi Service';
import Onewaycabpunetomumbai from './pages/One Way Cab Pune to Mumbai';
import Punetomiraroadacb from './pages/Pune to Mira Road Cab';
import Punemumbaiairportreturn from './pages/Pune to Mumbai Airport Return Cab';
import Punetoborivalicab from './pages/Pune to Borivali Cab';
import Punetokkalyancab from './pages/Pune to Kalyan Cab';
import Taxifrpunetomumjbaon from './pages/Taxi From Pune to Mumbai Airport';
import Punetomumbaiairportinnova from './pages/Pune to Mumbai Airport Innova Crysta';
import ScrollToTop from './components/ScrollToTop';
import Punetomumbaiairportertiga from './pages/Pune to Mumbai Airport Ertiga Cab';
import Bestcabservicepunetomumbai from './pages/Best Cab Service Pune to Mumbai';
import Puneairporttomumbaiairport from './pages/Pune Airport to Mumbai Airport Cab';
import Bestmumbaitopunecabservice from './pages/Best Mumbai to Pune Cab Service';
import Onlinemumbaitopunecab from './pages/Online Mumbai to Pune Cab Booking';
import Mumbaitopunecabs from './pages/Mumbai to Pune Cabs';
import Mumbaiairporttopuunecabs from './pages/Mumbai Airport to Pune Cabs';
import Dadartopunecabs from './pages/Dadar to Pune Cabs';
import Mumbaitopuneonewaycab from './pages/Mumbai to Pune One Way Cab';
import Alanditopunecabs from './pages/Andheri to Pune Cabs';
import Badratopunecabs from './pages/Bandra to Pune Cabs';
import Santacruztopunecabs from './pages/Santacruz to Pune Cabs';
import Mumbaicentraltopune from './pages/Mumbai Central to Pune Cab';
import Borivalitopunecabs from './pages/Borivali to Pune Cabs';
import Mumbaitopimprichichwad from './pages/Mumbai to Pimpri Chinchwad Cab';
import Navimumbaitopunecab from './pages/Navi Mumbai to Pune Cab';
import Mumbaiairporttopunecitycab from './pages/Mumbai Airport to Pune City Cab';
import Mumbaitopunedailycabs from './pages/Mumbai to Pune Daily Cabs';
import Mumbaitopuneonlinecabs from './pages/Mumbai to Pune Online Cab';
import Mumbaipunecabbooking from './pages/Mumbai Pune Cab Booking';
import Jogeshwaritopunecabservice from './pages/Jogeshwari to Pune Cab Service';
import Goregaontopunecab from './pages/Goregaon to Pune Cab';
import Kandivalitopunecabs from './pages/Kandivali to Pune Cab';
import Vileparletopunecab from './pages/Vile Parle to Pune Cab Service';
import Bhanduptopunecabs from './pages/Bhandup to Pune Cabs';
import Ghatkopartopunecabservice from './pages/Ghatkopar to Pune Cab Service';
import Kurlatopunetaxiservice from './pages/Kurla to Pune Taxi Service';
import Powaimumbaipunecabservice from './pages/Powai Mumbai Pune Cab Service';
import Chemburtopunecba from './pages/Chembur to Pune Cab';
import Terminalonetwothreemumbai from './pages/Terminal 1,2,3 Mumbai Airport to Pune Cab';
import Thanetopunecabs from './pages/Thane to Pune Cabs';
import Vikhrolitopunecab from './pages/Vikhroli to Pune Cab Services';
import Mumbaitopuneinnovacrysta from './pages/Mumbai to Pune Innova Crysta Cab';
import Mumbaiairporttopuneertiga from './pages/Mumbai Airport to Pune Ertiga on Rent';
import Mumbaiairportcarrental from './pages/Mumbai Airport Car Rental';
import Panveltopunecab from './pages/Panvel to Pune Cab';
import Churchgatetopunecab from './pages/Church Gate to Pune Cab Service';
import Bycullatopunecab from './pages/Byculla to Pune Cab Service';
import Vashitopunecabs from './pages/Vashi to Pune Cabs';
import Khargartopunecab from './pages/Kharghar to Pune Cabs';
import Mankhurdtopunecab from './pages/Mankhurd to Pune Cab';
import Punemumbaidailycabservice from './pages/Pune Mumbai Daily Cab Service';
import Onewaytaximumbaitopune from './pages/One Way Taxi Mumbai to Pune';
import Innovacrystaonrentinpune from './pages/Innova Crysta on Rent in Pune';
import Ertigacabbookinginpune from './pages/Ertiga Cab Booking in Pune';
import Kiacarrecnceonrenrinpune from './pages/Kia Carens On Rent in Pune';
import Swiftdzireonrentinpune from './pages/Swift Dzire On Rent in Pune';
import Sedancabbookinginpune from './pages/Sedan Cabs Booking in Pune';
import Forceurbaniaonrentinpune from './pages/Force Urbania On Rent in Pune';
import Fortuneronrentinpune from './pages/Fortuner On Rent in Pune';
import Miraroadtopunecab from './pages/Mira Road to Pune Cab';
import Dahisartopunecabs from './pages/Dahisar to Pune Cabs';
import Mahimtopunecabservice from './pages/Mahim to Pune Cab Service';
import Maladtopunecab from './pages/Malad to Pune Cab';
import Navimumbaiairportcabservice from './pages/Navi Mumbai Airport Cab Service';
import Mumbaiairportcabservice from './pages/Mumbai Airport Cab Service';
import Mumbaitopuneairportcabs from './pages/Mumbai to Pune Airport Cabs';
import TermsConditions from './components/TermsConditions';
import PrivacyPolicy from './components/PrivacyPolicy';
import Gallery from './components/Gallery';
import Magarpattacitytomumbaicabserive from './pages/Magarpatta City to Mumbai Cab Service';
import Amanoraparktowntomumbaicabs from './pages/Amanora Park Town to Mumbai Cabs';
import Kalyaninagartomumbbaicab from './pages/Kalyani Nagar to Mumbai Cabs';
import Yerwadatomumbaicabservice from './pages/Yerawada to Mumbai Cab Service';
import Mundhwatomumbaicab from './pages/Mundhwa to Mumbai Cabs';
import Logegaontomumbaicabs from './pages/Lohegaon to Mumbai Cabs';
import Dhanoritomumbaicabs from './pages/Dhanori to Mumbai Cabs';
import Keshavnagartomumbaicabs from './pages/Keshav Nagar to Mumbai Cabs';
import Puneairporttomumbaicabs from './pages/Pune Airport to Mumbai Cabs';
import Shivajinagartomumbaicabs from './pages/Shivaji Nagar to Mumbai Cabs';
import Deccangymkhanatomumbaicabserice from './pages/Deccan Gymkhana to Mumbai Cab Service';
import Swargatetomumbaicabs from './pages/Swargate to Mumbai Cabs';
import Punerailwaystaicabsationtomumb from './pages/Pune Railway Station to Mumbai Cabs';
import Camppunetomumbaicabs from './pages/Camp Pune to Mumbai Cabs';
import Sadashivpethtomumbaicabs from './pages/Sadashiv Peth to Mumbai Cabs';
import Karvenagartomumbaicabs from './pages/Karve Nagar to Mumbai Cabs';
import Sinhagadroadtomumbaicabs from './pages/Sinhagad Road to Mumbai Cabs';
import Dhayaritomumbaicabservice from './pages/Dhayari to Mumbai Cab Service';
import Katrajtomumbaicabs from './pages/Katraj to Mumbai Cabs';
import Nibmroadtomumbaicabs from './pages/NIBM Road to Mumbai Cabs';
import Undritomumbaicabservice from './pages/Undri to Mumbai Cab Service';
import Pimprichichwadtomumbaicabs from './pages/Pimpri Chinchwad to Mumbai Cabs';
import Chichwadtoumumbaicabs from './pages/Chinchwad to Mumbai Cabs';
import Nigditomumbaicabs from './pages/Nigdi to Mumbai Cab';
import Akurditomumbaicabs from './pages/Akurdi to Mumbai Cabs';
import Ravettomumbaicabservice from './pages/Ravet to Mumbai Cab Service';
import Kiwaletomumbaicabs from './pages/Kiwale to Mumbai Cabs';
import Moshitomumbaicabs from './pages/Moshi to Mumbai Cabs';
import Chakantomumbaicabs from './pages/Chakan to Mumbai Cabs';
import Charholitomumbaicabs from './pages/Charholi to Mumbai Cab';
import Punetomumbaiairporttaxi from './pages/Pune to Mumbai Airport Taxi';
import Punetomumbaiairportcabservice from './pages/Pune to Mumbai Airport Cab Service';
import Punetomumbaiairporttaxiservice from './pages/Pune to Mumbai Airport Taxi Service';
import Punetomumbaiairportdropcabs from './pages/Pune to Mumbai Airport Drop Cab';
import Punetomumbaiairportterminal from './pages/Pune to Mumbai Airport Terminal 1 Cab';
import Punetomumbaiairportterminaltwocab from './pages/Pune to Mumbai Airport Terminal 2 Cab';
import Punetomumbaiairportonewaycab from './pages/Pune to Mumbai Airport One Way Cab';
import Punetomumbaiairportcabfare from './pages/Pune to Mumbai Airport Cab Fare';
import Punetomumbaiairporttaxicharge from './pages/Pune to Mumbai Airport Taxi Charges';
import Punetonavimumbaiinternatinalairport from './pages/Pune to Navi Mumbai International Airport Taxi';
import Twofourpuneaiairportcabtomumb from './pages/24 Hours Pune to Mumbai Airport Cab Service';
import Cabserviceinbhugaonpune from './pages/Cab Services in Bhugaon Pune';
import Cabserviceinbavdhanpune from './pages/Cab Services in Bavdhan Pune';
import Mumbaitopunetaxi from './pages/Mumbai to Pune Taxi';
import Mumbaitopunetaxiservice from './pages/Mumbai to Pune Taxi Service';
import Mumbaitopuneonewaytaxi from './pages/Mumbai to Pune One Way Taxi';
import Mumbaitopunecarrental from './pages/Mumbai to Pune Car Rental';
import Mumbaitopunecarhire from './pages/Mumbai to Pune Car Hire';
import Mumbaitopunecabfare from './pages/Mumbai to Pune Cab Fare';
import Mumbaitopunetaxifare from './pages/Mumbai to Pune Taxi Fare';
import Mumbaitopunecabcharge from './pages/Mumbai to Pune Cab Charges';
import Cheapstcabfrommumbaitopune from './pages/Cheapest Cab from Mumbai to Pune';
import Bestcabservicefrommumbaitopune from './pages/Best Cab Service from Mumbai to Pune';
import Mumbaitopunedailycabservice from './pages/Mumbai to Pune Daily Cab Service';
import Mumbaipunedailytaxiservice from './pages/Mumbai Pune Daily Taxi Service';
import Mumbaitopunedripcabservice from './pages/Mumbai to Pune Drop Cab Service';
import Mumbaitopuneonlinecabbokking from './pages/Mumbai to Pune Online Cab Booking';
import Mumbaitopuneeasrlymorningcabs from './pages/Mumbai to Pune Early Morning Cab';
import Mumbaitopunecorporatecabservice from './pages/Mumbai to Pune Corporate Cab Service';
import Mumbaitopunedoorsteppickup from './pages/Mumbai to Pune Doorstep Pickup Cab';
import Mumbaitopuneroundtripcab from './pages/Mumbai to Pune Round Trip Cab';
import Panvelairporttopunecab from './pages/Panvel Airport to Pune Cab';
import Navimumbaiairporttopunecab from './pages/Navi Mumbai Airport to Pune Cab';
import Navimumbaiinalairportternatin from './pages/Navi Mumbai International Airport to Pune Cab';
import Career from './components/Career';
import Enquiry from './components/Enquiry';
import Packages from './pages/Packages';
import About from './pages/About';
import OurFleets from './pages/OurFleets';
import FloatingContact from './components/FloatingContact';

function App() {
  return (
    <Router>
      {/* <ContactButtons /> */}
      <ScrollToTop />
      <FloatingContact />
<Header />
      <Routes>
        <Route path="/" element={<HeroSection />} />
        <Route path="/about-us" element={<About />} />

        <Route path="/contact-us" element={<Contact />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/our-fleet" element={<OurFleets />} />
        <Route path="/career" element={<Career />} />
        <Route path="/enquiry" element={<Enquiry />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/term-condition" element={<TermsConditions />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/pune-to-mumbai-cabs" element={<Punetomumbaicabs />} />


        <Route path="/pune-to-mumbai-airport-cab" element={<Punetomumbaiairportcab />} />
<Route path="/pune-to-mumbai-international-airport-cab" element={<Punetomumbaiinternatinal />} />
<Route path="/pune-to-mumbai-one-way-cab" element={<Punetomumbaionewaycab />} />
<Route path="/pune-mumbai-car-hire" element={<Punemumbaicarhire />} />
<Route path="/pune-to-mumbai-taxi-fare" element={<Punetomumbaitaxifare />} />
<Route path="/pune-to-mumbai-online-cab-booking" element={<Punetomumbaionlinecab />} />
<Route path="/pimpri-chinchwad-to-mumbai-cab" element={<Pimprichichwadtomumbai />} />
<Route path="/baner-to-mumbai-cabs" element={<Banertomumbaicabs />} />
<Route path="/hinjewadi-to-mumbai-cabs" element={<Hinjwaditomumbaicab />} />
<Route path="/pimple-saudagar-to-mumbai-cab-service" element={<Pimplesaudagartomumbai />} />
<Route path="/wakad-to-mumbai-cabs" element={<Wakadtomumaicabs />} />
<Route path="/hadapsar-to-mumbai-cabs" element={<Hadapsartomumbaicabs />} />
<Route path="/kalyani-nagar-to-mumbai-taxi" element={<Kalyaninagartomumbaitaxi />} />
<Route path="/koregaon-park-to-mumbai-cabs" element={<Koregaonparktomumbaicabs />} />
<Route path="/kothrud-to-mumbai-cabs" element={<Kothrudtomumbaicabs />} />
<Route path="/kharadi-to-mumbai-cabs" element={<Kharaditomumbaicabs />} />
<Route path="/shivajinagar-to-mumbai-cabs" element={<Shivajinagaratomumbaicabs />} />
<Route path="/pune-to-mumbai-ertiga-cab" element={<Punetomumbaiertigacab />} />
<Route path="/pune-to-mumbai-innova-crysta-cabs" element={<Punetomumbaiinnovacrysta />} />
<Route path="/pune-to-mumbai-sedan-cab" element={<Punetomumbaisedancab />} />
<Route path="/kondhwa-to-mumbai-cabs" element={<Kondhwatomumaicabs />} />
<Route path="/viman-nagar-to-mumbai-cabs" element={<Vimannagartomumbaicabs />} />
<Route path="/katraj-to-mumbai-cab-service" element={<Katrajtomumbaicabservice />} />
<Route path="/pune-station-to-mumbai-cabs-service" element={<Punestationtomumbaicabs />} />
<Route path="/boat-club-road-to-mumbai-cabs" element={<Boatclubroadtomumba />} />
<Route path="/vishrantwadi-to-mumbai-cabs" element={<Vishrantwaditomumbaicabs />} />
<Route path="/alandi-to-mumbai-cabs-service" element={<Alanditomumbaicabs />} />
<Route path="/wagholi-to-mumbai-cabs" element={<Wagholitomumbaicabs />} />
<Route path="/cab-service-in-pimpri-chinchwad" element={<Cabserviceinpimprchichwad />} />
<Route path="/cheapest-cab-service-in-pune" element={<Cheapestcabsserviceinpune />} />
<Route path="/best-cab-service-in-pune" element={<Bestcabserviceinpune />} />
<Route path="/pune-to-mumbai-round-trip-cab-fare" element={<Punetomumbaroundtripcab />} />
<Route path="/pune-to-mumbai-cab-booking" element={<Punetomumbaicabbooking />} />
<Route path="/book-cab-from-pune-to-mumbai" element={<Bookcabfrompunetomumbai />} />
<Route path="/pune-to-navi-mumbai-airport-cab" element={<Punetonavimumbaiairport />} />
<Route path="/pune-to-navi-mumbai-cab" element={<Punetonavimumbaicab />} />
<Route path="/pune-to-navi-mumbai-innova-crysta" element={<Punetonavimumbaiinnova />} />
<Route path="/pune-to-mumbai-airport-drop-innova" element={<Punetomumbaiairportdropinnova />} />



<Route path="/pune-to-panvel-cabs" element={<Punetopanvelcabs />} />
<Route path="/pune-mulund-cab-service" element={<Punemuundcabservice />} />
<Route path="/pune-to-mumbai-darshan-cab" element={<Punetomumbaidarshancab />} />
<Route path="/pune-to-mumbai-darshan-package" element={<Punetomumbaidarshanpackages />} />
<Route path="/pune-to-dadar-cab" element={<Punetodadarcabs />} />
<Route path="/pune-to-bandra-cab" element={<Punetobadracabs />} />
<Route path="/pune-to-vasai-virar-cab" element={<Punetovasaivirrar />} />
<Route path="/pune-to-powai-cab" element={<Punetopowaicab />} />
<Route path="/pune-mumbai-taxi-service" element={<Punemumbaitaxiservice />} />
<Route path="/one-way-cab-pune-to-mumbai" element={<Onewaycabpunetomumbai />} />
<Route path="/pune-to-mira-road-cab" element={<Punetomiraroadacb />} />
<Route path="/pune-to-mumbai-airport-return-cab" element={<Punemumbaiairportreturn />} />
<Route path="/pune-to-borivali-cab" element={<Punetoborivalicab />} />
<Route path="/pune-to-kalyan-cab" element={<Punetokkalyancab />} />
<Route path="/taxi-from-pune-to-mumbai-airport" element={<Taxifrpunetomumjbaon />} />
<Route path="/pune-to-mumbai-airport-innova-crysta" element={<Punetomumbaiairportinnova />} />
<Route path="/pune-to-mumbai-airport-ertiga-cab" element={<Punetomumbaiairportertiga />} />
<Route path="/best-cab-service-pune-to-mumbai" element={<Bestcabservicepunetomumbai />} />
<Route path="/pune-airport-to-mumbai-airport-cab" element={<Puneairporttomumbaiairport />} />
<Route path="/best-mumbai-to-pune-cab-service" element={<Bestmumbaitopunecabservice />} />
<Route path="/online-mumbai-to-pune-cab-booking" element={<Onlinemumbaitopunecab />} />
<Route path="/mumbai-to-pune-cabs" element={<Mumbaitopunecabs />} />
<Route path="/mumbai-airport-to-pune-cabs" element={<Mumbaiairporttopuunecabs />} />
<Route path="/dadar-to-pune-cabs" element={<Dadartopunecabs />} />
<Route path="/mumbai-to-pune-one-way-cab" element={<Mumbaitopuneonewaycab />} />
<Route path="/andheri-to-pune-cabs" element={<Alanditopunecabs />} />
<Route path="/bandra-to-pune-cabs" element={<Badratopunecabs />} />
<Route path="/santacruz-to-pune-cabs" element={<Santacruztopunecabs />} />
<Route path="/mumbai-central-to-pune-cab" element={<Mumbaicentraltopune />} />
<Route path="/borivali-to-pune-cabs" element={<Borivalitopunecabs />} />
<Route path="/mumbai-to-pimpri-chinchwad-cab" element={<Mumbaitopimprichichwad />} />
<Route path="/navi-mumbai-to-pune-cab" element={<Navimumbaitopunecab />} />
<Route path="/mumbai-airport-to-pune-city-cab" element={<Mumbaiairporttopunecitycab />} />
<Route path="/mumbai-to-pune-daily-cabs" element={<Mumbaitopunedailycabs />} />
<Route path="/mumbai-to-pune-online-cab" element={<Mumbaitopuneonlinecabs />} />
<Route path="/mumbai-pune-cab-booking" element={<Mumbaipunecabbooking />} />
<Route path="/jogeshwari-to-pune-cab-service" element={<Jogeshwaritopunecabservice />} />
<Route path="/goregaon-to-pune-cab" element={<Goregaontopunecab />} />
<Route path="/kandivali-to-pune-cab" element={<Kandivalitopunecabs />} />



<Route path="/vile-parle-to-pune-cab-service" element={<Vileparletopunecab />} />
<Route path="/bhandup-to-pune-cabs" element={<Bhanduptopunecabs />} />
<Route path="/ghatkopar-to-pune-cab-service" element={<Ghatkopartopunecabservice />} />
<Route path="/kurla-to-pune-taxi-service" element={<Kurlatopunetaxiservice />} />
<Route path="/powai-mumbai-pune-cab-service" element={<Powaimumbaipunecabservice />} />
<Route path="/chembur-to-pune-cab" element={<Chemburtopunecba />} />
<Route path="/terminal-1-2-3-mumbai-airport-to-pune-cab" element={<Terminalonetwothreemumbai />} />
<Route path="/thane-to-pune-cabs" element={<Thanetopunecabs />} />
<Route path="/vikhroli-to-pune-cab-services" element={<Vikhrolitopunecab />} />
<Route path="/mumbai-to-pune-innova-crysta-cab" element={<Mumbaitopuneinnovacrysta />} />
<Route path="/mumbai-airport-to-pune-ertiga-on-rent" element={<Mumbaiairporttopuneertiga />} />
<Route path="/mumbai-airport-car-rental" element={<Mumbaiairportcarrental />} />
<Route path="/panvel-to-pune-cab" element={<Panveltopunecab />} />
<Route path="/church-gate-to-pune-cab-service" element={<Churchgatetopunecab />} />
<Route path="/byculla-to-pune-cab-service" element={<Bycullatopunecab />} />
<Route path="/vashi-to-pune-cabs" element={<Vashitopunecabs />} />
<Route path="/kharghar-to-pune-cabs" element={<Khargartopunecab />} />
<Route path="/mankhurd-to-pune-cab" element={<Mankhurdtopunecab />} />
<Route path="/pune-mumbai-daily-cab-service" element={<Punemumbaidailycabservice />} />
<Route path="/one-way-taxi-mumbai-to-pune" element={<Onewaytaximumbaitopune />} />
<Route path="/innova-crysta-on-rent-in-pune" element={<Innovacrystaonrentinpune />} />
<Route path="/ertiga-cab-booking-in-pune" element={<Ertigacabbookinginpune />} />
<Route path="/kia-carens-on-rent-in-pune" element={<Kiacarrecnceonrenrinpune />} />
<Route path="/swift-dzire-on-rent-in-pune" element={<Swiftdzireonrentinpune />} />
<Route path="/sedan-cabs-booking-in-pune" element={<Sedancabbookinginpune />} />
<Route path="/force-urbania-on-rent-in-pune" element={<Forceurbaniaonrentinpune />} />
<Route path="/fortuner-on-rent-in-pune" element={<Fortuneronrentinpune />} />
<Route path="/mira-road-to-pune-cab" element={<Miraroadtopunecab />} />
<Route path="/dahisar-to-pune-cabs" element={<Dahisartopunecabs />} />
<Route path="/mahim-to-pune-cab-service" element={<Mahimtopunecabservice />} />
<Route path="/malad-to-pune-cab" element={<Maladtopunecab />} />
<Route path="/navi-mumbai-airport-cab-service" element={<Navimumbaiairportcabservice />} />
<Route path="/mumbai-airport-cab-service" element={<Mumbaiairportcabservice />} />
<Route path="/mumbai-to-pune-airport-cabs" element={<Mumbaitopuneairportcabs />} />


<Route path="/magarpatta-city-to-mumbai-cab-service" element={<Magarpattacitytomumbaicabserive />} />
<Route path="/amanora-park-town-to-mumbai-cabs" element={<Amanoraparktowntomumbaicabs />} />
<Route path="/kalyani-nagar-to-mumbai-cabs" element={<Kalyaninagartomumbbaicab />} />
<Route path="/yerawada-to-mumbai-cab-service" element={<Yerwadatomumbaicabservice />} />
<Route path="/mundhwa-to-mumbai-cabs" element={<Mundhwatomumbaicab />} />
<Route path="/lohegaon-to-mumbai-cabs" element={<Logegaontomumbaicabs />} />
<Route path="/dhanori-to-mumbai-cabs" element={<Dhanoritomumbaicabs />} />
<Route path="/keshav-nagar-to-mumbai-cabs" element={<Keshavnagartomumbaicabs />} />
<Route path="/pune-airport-to-mumbai-cabs" element={<Puneairporttomumbaicabs />} />
<Route path="/shivaji-nagar-to-mumbai-cabs" element={<Shivajinagartomumbaicabs />} />
<Route path="/deccan-gymkhana-to-mumbai-cab-service" element={<Deccangymkhanatomumbaicabserice />} />
<Route path="/swargate-to-mumbai-cabs" element={<Swargatetomumbaicabs />} />
<Route path="/pune-railway-station-to-mumbai-cabs" element={<Punerailwaystaicabsationtomumb />} />
<Route path="/camp-pune-to-mumbai-cabs" element={<Camppunetomumbaicabs />} />
<Route path="/sadashiv-peth-to-mumbai-cabs" element={<Sadashivpethtomumbaicabs />} />
<Route path="/karve-nagar-to-mumbai-cabs" element={<Karvenagartomumbaicabs />} />
<Route path="/sinhagad-road-to-mumbai-cabs" element={<Sinhagadroadtomumbaicabs />} />
<Route path="/dhayari-to-mumbai-cab-service" element={<Dhayaritomumbaicabservice />} />
<Route path="/katraj-to-mumbai-cabs" element={<Katrajtomumbaicabs />} />
<Route path="/nibm-road-to-mumbai-cabs" element={<Nibmroadtomumbaicabs />} />
<Route path="/undri-to-mumbai-cab-service" element={<Undritomumbaicabservice />} />
<Route path="/pimpri-chinchwad-to-mumbai-cabs" element={<Pimprichichwadtomumbaicabs />} />
<Route path="/chinchwad-to-mumbai-cabs" element={<Chichwadtoumumbaicabs />} />
<Route path="/nigdi-to-mumbai-cab" element={<Nigditomumbaicabs />} />
<Route path="/akurdi-to-mumbai-cabs" element={<Akurditomumbaicabs />} />
<Route path="/ravet-to-mumbai-cab-service" element={<Ravettomumbaicabservice />} />
<Route path="/kiwale-to-mumbai-cabs" element={<Kiwaletomumbaicabs />} />
<Route path="/moshi-to-mumbai-cabs" element={<Moshitomumbaicabs />} />
<Route path="/chakan-to-mumbai-cabs" element={<Chakantomumbaicabs />} />
<Route path="/charholi-to-mumbai-cab" element={<Charholitomumbaicabs />} />
<Route path="/pune-to-mumbai-airport-taxi" element={<Punetomumbaiairporttaxi />} />
<Route path="/pune-to-mumbai-airport-cab-service" element={<Punetomumbaiairportcabservice />} />
<Route path="/pune-to-mumbai-airport-taxi-service" element={<Punetomumbaiairporttaxiservice />} />
<Route path="/pune-to-mumbai-airport-drop-cab" element={<Punetomumbaiairportdropcabs />} />
<Route path="/pune-to-mumbai-airport-terminal-1-cab" element={<Punetomumbaiairportterminal />} />
<Route path="/pune-to-mumbai-airport-terminal-2-cab" element={<Punetomumbaiairportterminaltwocab />} />
<Route path="/pune-to-mumbai-airport-one-way-cab" element={<Punetomumbaiairportonewaycab />} />
<Route path="/pune-to-mumbai-airport-cab-fare" element={<Punetomumbaiairportcabfare />} />
<Route path="/pune-to-mumbai-airport-taxi-charges" element={<Punetomumbaiairporttaxicharge />} />
<Route path="/pune-to-navi-mumbai-international-airport-taxi" element={<Punetonavimumbaiinternatinalairport />} />
<Route path="/24-hours-pune-to-mumbai-airport-cab-service" element={<Twofourpuneaiairportcabtomumb />} />
<Route path="/cab-services-in-bhugaon-pune" element={<Cabserviceinbhugaonpune />} />
<Route path="/cab-services-in-bavdhan-pune" element={<Cabserviceinbavdhanpune />} />

<Route path="/mumbai-to-pune-taxi" element={<Mumbaitopunetaxi />} />
<Route path="/mumbai-to-pune-taxi-service" element={<Mumbaitopunetaxiservice />} />
<Route path="/mumbai-to-pune-one-way-taxi" element={<Mumbaitopuneonewaytaxi />} />
<Route path="/mumbai-to-pune-car-rental" element={<Mumbaitopunecarrental />} />
<Route path="/mumbai-to-pune-car-hire" element={<Mumbaitopunecarhire />} />
<Route path="/mumbai-to-pune-cab-fare" element={<Mumbaitopunecabfare />} />
<Route path="/mumbai-to-pune-taxi-fare" element={<Mumbaitopunetaxifare />} />
<Route path="/mumbai-to-pune-cab-charges" element={<Mumbaitopunecabcharge />} />
<Route path="/cheapest-cab-from-mumbai-to-pune" element={<Cheapstcabfrommumbaitopune />} />
<Route path="/best-cab-service-from-mumbai-to-pune" element={<Bestcabservicefrommumbaitopune />} />
<Route path="/mumbai-to-pune-daily-cab-service" element={<Mumbaitopunedailycabservice />} />
<Route path="/mumbai-pune-daily-taxi-service" element={<Mumbaipunedailytaxiservice />} />
<Route path="/mumbai-to-pune-drop-cab-service" element={<Mumbaitopunedripcabservice />} />
<Route path="/mumbai-to-pune-online-cab-booking" element={<Mumbaitopuneonlinecabbokking />} />
<Route path="/mumbai-to-pune-early-morning-cab" element={<Mumbaitopuneeasrlymorningcabs />} />
<Route path="/mumbai-to-pune-corporate-cab-service" element={<Mumbaitopunecorporatecabservice />} />
<Route path="/mumbai-to-pune-doorstep-pickup-cab" element={<Mumbaitopunedoorsteppickup />} />
<Route path="/mumbai-to-pune-round-trip-cab" element={<Mumbaitopuneroundtripcab />} />
<Route path="/panvel-airport-to-pune-cab" element={<Panvelairporttopunecab />} />
<Route path="/navi-mumbai-airport-to-pune-cab" element={<Navimumbaiairporttopunecab />} />
<Route path="/navi-mumbai-international-airport-to-pune-cab" element={<Navimumbaiinalairportternatin />} />
      </Routes>



      <Footer />
    </Router>
  );
}

export default App;

/*import React from "react";
import { useNavigate } from "react-router-dom";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import PeopleIcon from "@mui/icons-material/People";
import EmergencyIcon from "@mui/icons-material/Report";
import ScienceIcon from "@mui/icons-material/Science";
import HealingIcon from "@mui/icons-material/Healing";
import MedicationIcon from "@mui/icons-material/Medication";
import "./Home.css"; // Import CSS file

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home">
      
      <header className="navbar">
        <div className="navbar-logo">
          
          
        </div>
      </header>

      
      <section className="hero">
        <h2>Welcome to Our Hospital 🏥</h2>
        <p>
          Compassionate care, cutting-edge technology, and trusted doctors at
          your service. Book appointments and manage health with ease.
        </p>
        <button className="hero-btn" onClick={() => navigate("/doctors")}>
          Find a Doctor
        </button>
      </section>

     
      <section className="quick-access">
        <h2>Quick Access</h2>
        <p>Navigate easily through the hospital system</p>

        <div className="card-container">
          
          <div className="card">
            <MedicalServicesIcon className="card-icon doctors" />
            <h3>Doctors</h3>
            <p>View all doctors and book appointments</p>
            <button onClick={() => navigate("/doctors")}>Explore</button>
          </div>

          
          <div className="card">
            <EventAvailableIcon className="card-icon appointments" />
            <h3>Appointments</h3>
            <p>Manage your upcoming appointments</p>
            <button onClick={() => navigate("/appointments")}>Manage</button>
          </div>

         
          <div className="card">
            <PeopleIcon className="card-icon patients" />
            <h3>Patients</h3>
            <p>View patient records and history</p>
            <button onClick={() => navigate("/patients")}>View</button>
          </div>
        </div>
      </section>

    
      <section className="services">
        <h2>Our Hospital Services</h2>
        <p>We provide world-class medical facilities for your health and safety</p>

        <div className="service-container">
          <div className="service-card">
            <EmergencyIcon className="service-icon" />
            <h3>Emergency Care</h3>
            <p>24/7 emergency services with highly trained staff and modern facilities.</p>
          </div>

          <div className="service-card">
            <MedicationIcon className="service-icon" />
            <h3>Pharmacy</h3>
            <p>Well-stocked pharmacy providing medicines and healthcare essentials.</p>
          </div>

          <div className="service-card">
            <ScienceIcon className="service-icon" />
            <h3>Laboratory</h3>
            <p>Advanced diagnostic labs for accurate and quick health reports.</p>
          </div>

          <div className="service-card">
            <HealingIcon className="service-icon" />
            <h3>ICU & Surgery</h3>
            <p>State-of-the-art ICU and operation theaters with expert doctors.</p>
          </div>
        </div>
      </section>

      
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section about">
            <h3>Smart Hospital</h3>
            <p>
              Delivering world-class healthcare with compassion, technology, and
              trust. Your health is our priority.
            </p>
          </div>

          <div className="footer-section links">
            <h3>Quick Links</h3>
            <ul>
              <li onClick={() => navigate("/")}>Home</li>
              <li onClick={() => navigate("/doctors")}>Doctors</li>
              <li onClick={() => navigate("/appointments")}>Appointments</li>
              <li onClick={() => navigate("/patients")}>Patients</li>
            </ul>
          </div>

          <div className="footer-section contact">
            <h3>Contact Us</h3>
            <p>Email: info@smarthospital.com</p>
            <p>Phone: +91 98765 43210</p>
            <p>Address: 123 Health Street, City, India</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Smart Hospital | All Rights Reserved</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;*/


/*import React from "react";
import { useNavigate } from "react-router-dom";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import PeopleIcon from "@mui/icons-material/People";
import EmergencyIcon from "@mui/icons-material/Report";
import ScienceIcon from "@mui/icons-material/Science";
import HealingIcon from "@mui/icons-material/Healing";
import MedicationIcon from "@mui/icons-material/Medication";
import "./Home.css"; // Import CSS file

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home">
     

      
      <section className="hero">
        <h2>Welcome to Our Hospital 🏥</h2>
        <p>
          Compassionate care, cutting-edge technology, and trusted doctors at
          your service. Book appointments and manage health with ease.
        </p>
        <button className="hero-btn" onClick={() => navigate("/doctors")}>
          Find a Doctor
        </button>
      </section>

     
      <section className="quick-access">
        <h2>Quick Access</h2>
        <p>Navigate easily through the hospital system</p>

        <div className="card-container">
         
          <div className="card">
            <MedicalServicesIcon className="card-icon doctors" />
            <h3>Doctors</h3>
            <p>View all doctors and book appointments</p>
            <button onClick={() => navigate("/doctors")}>Explore</button>
          </div>

          
          <div className="card">
            <EventAvailableIcon className="card-icon appointments" />
            <h3>Appointments</h3>
            <p>Manage your upcoming appointments</p>
            <button onClick={() => navigate("/appointments")}>Manage</button>
          </div>

          
          <div className="card">
            <PeopleIcon className="card-icon patients" />
            <h3>Patients</h3>
            <p>View patient records and history</p>
            <button onClick={() => navigate("/patients")}>View</button>
          </div>
        </div>
      </section>

     
      <section className="services">
        <h2>Our Hospital Services</h2>
        <p>We provide world-class medical facilities for your health and safety</p>

        <div className="service-container">
          <div className="service-card">
            <EmergencyIcon className="service-icon" />
            <h3>Emergency Care</h3>
            <p>
              24/7 emergency services with highly trained staff and modern
              facilities.
            </p>
          </div>

          <div className="service-card">
            <MedicationIcon className="service-icon" />
            <h3>Pharmacy</h3>
            <p>
              Well-stocked pharmacy providing medicines and healthcare
              essentials.
            </p>
          </div>

          <div className="service-card">
            <ScienceIcon className="service-icon" />
            <h3>Laboratory</h3>
            <p>
              Advanced diagnostic labs for accurate and quick health reports.
            </p>
          </div>

          <div className="service-card">
            <HealingIcon className="service-icon" />
            <h3>ICU & Surgery</h3>
            <p>
              State-of-the-art ICU and operation theaters with expert doctors.
            </p>
          </div>
        </div>
      </section>

      
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section about">
            <h3>Smart Hospital</h3>
            <p>
              Delivering world-class healthcare with compassion, technology, and
              trust. Your health is our priority.
            </p>
          </div>

          <div className="footer-section links">
            <h3>Quick Links</h3>
            <ul>
              <li onClick={() => navigate("/")}>Home</li>
              <li onClick={() => navigate("/doctors")}>Doctors</li>
              <li onClick={() => navigate("/appointments")}>Appointments</li>
              <li onClick={() => navigate("/patients")}>Patients</li>
            </ul>
          </div>

          <div className="footer-section contact">
            <h3>Contact Us</h3>
            <p>Email: info@smarthospital.com</p>
            <p>Phone: +91 98765 43210</p>
            <p>Address: 123 Health Street, City, India</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Smart Hospital | All Rights Reserved</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;*/

/*import React from "react";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick"; // Slider component
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import PeopleIcon from "@mui/icons-material/People";
import EmergencyIcon from "@mui/icons-material/Report";
import ScienceIcon from "@mui/icons-material/Science";
import HealingIcon from "@mui/icons-material/Healing";
import MedicationIcon from "@mui/icons-material/Medication";
import "./Home.css"; // Your existing CSS
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Home = () => {
  const navigate = useNavigate();

  // Slider settings
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  return (
    <div className="home">
     
      <div className="slider-container">
        <Slider {...settings}>
          <div>
            <img
              src="https://media.istockphoto.com/id/2157660016/photo/closeup-image-of-stethoscope-and-five-stars-on-wooden-table-with-copy-space.jpg?s=612x612&w=0&k=20&c=Zx2cW3q8gbTz80DYmoxu7polLRQ3RWQDkYUt59YaBDw="
              alt="Hospital Excellence"
            />
          </div>
          <div>
            <img
              src="https://marketplace.canva.com/EAGNOYJRqDs/1/0/1600w/canva-blue-and-white-simple-medical-facebook-cover-3K5PVTxnjI4.jpg"
              alt="Best Doctors"
            />
          </div>
          <div>
            <img
              src="https://www.zarla.com/images/zarla-laboratory-website-examples-3600x2400-20240716.jpg?width=1056&dpr=2&crop=2:1&format=jpg"
              alt="Modern Facilities"
            />
          </div>
        </Slider>
      </div>

    
      <section className="hero">
        <h2>Welcome to Our Hospital 🏥</h2>
        <p>
          Compassionate care, cutting-edge technology, and trusted doctors at
          your service. Book appointments and manage health with ease.
        </p>
        <button className="hero-btn" onClick={() => navigate("/doctors")}>
          Find a Doctor
        </button>
      </section>

      
      <section className="quick-access">
        <h2>Quick Access</h2>
        <p>Navigate easily through the hospital system</p>

        <div className="card-container">
          <div className="card">
            <MedicalServicesIcon className="card-icon doctors" />
            <h3>Doctors</h3>
            <p>View all doctors and book appointments</p>
            <button onClick={() => navigate("/doctors")}>Explore</button>
          </div>

          <div className="card">
            <EventAvailableIcon className="card-icon appointments" />
            <h3>Appointments</h3>
            <p>Manage your upcoming appointments</p>
            <button onClick={() => navigate("/appointments")}>Manage</button>
          </div>

          <div className="card">
            <PeopleIcon className="card-icon patients" />
            <h3>Patients</h3>
            <p>View patient records and history</p>
            <button onClick={() => navigate("/patients")}>View</button>
          </div>
        </div>
      </section>

      
      <section className="services">
        <h2>Our Hospital Services</h2>
        <p>We provide world-class medical facilities for your health and safety</p>

        <div className="service-container">
          <div className="service-card">
            <EmergencyIcon className="service-icon" />
            <h3>Emergency Care</h3>
            <p>24/7 emergency services with highly trained staff and modern facilities.</p>
          </div>

          <div className="service-card">
            <MedicationIcon className="service-icon" />
            <h3>Pharmacy</h3>
            <p>Well-stocked pharmacy providing medicines and healthcare essentials.</p>
          </div>

          <div className="service-card">
            <ScienceIcon className="service-icon" />
            <h3>Laboratory</h3>
            <p>Advanced diagnostic labs for accurate and quick health reports.</p>
          </div>

          <div className="service-card">
            <HealingIcon className="service-icon" />
            <h3>ICU & Surgery</h3>
            <p>State-of-the-art ICU and operation theaters with expert doctors.</p>
          </div>
        </div>
      </section>

    
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section about">
            <h3>Smart Hospital</h3>
            <p>
              Delivering world-class healthcare with compassion, technology, and
              trust. Your health is our priority.
            </p>
          </div>

          <div className="footer-section links">
            <h3>Quick Links</h3>
            <ul>
              <li onClick={() => navigate("/")}>Home</li>
              <li onClick={() => navigate("/doctors")}>Doctors</li>
              <li onClick={() => navigate("/appointments")}>Appointments</li>
              <li onClick={() => navigate("/patients")}>Patients</li>
            </ul>
          </div>

          <div className="footer-section contact">
            <h3>Contact Us</h3>
            <p>Email: info@smarthospital.com</p>
            <p>Phone: +91 98765 43210</p>
            <p>Address: 123 Health Street, City, India</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Smart Hospital | All Rights Reserved</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;*/

import React from "react";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick"; // Slider component
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import PeopleIcon from "@mui/icons-material/People";
import EmergencyIcon from "@mui/icons-material/Report";
import ScienceIcon from "@mui/icons-material/Science";
import HealingIcon from "@mui/icons-material/Healing";
import MedicationIcon from "@mui/icons-material/Medication";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import SmsIcon from "@mui/icons-material/Sms"; // ✅ SMS icon
import "./Home.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Home = () => {
  const navigate = useNavigate();

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2000, // 2 seconds per slide
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  return (
    <div className="home">
      {/* Slider */}
      <div className="slider-container">
        <Slider {...settings}>
          <div>
            <img
              src="https://media.istockphoto.com/id/2157660016/photo/closeup-image-of-stethoscope-and-five-stars-on-wooden-table-with-copy-space.jpg?s=612x612&w=0&k=20&c=Zx2cW3q8gbTz80DYmoxu7polLRQ3RWQDkYUt59YaBDw="
              alt="Hospital Excellence"
            />
          </div>
          <div>
            <img
              src="https://marketplace.canva.com/EAGNOYJRqDs/1/0/1600w/canva-blue-and-white-simple-medical-facebook-cover-3K5PVTxnjI4.jpg"
              alt="Best Doctors"
            />
          </div>
          <div>
            <img
              src="https://www.zarla.com/images/zarla-laboratory-website-examples-3600x2400-20240716.jpg?width=1056&dpr=2&crop=2:1&format=jpg"
              alt="Modern Facilities"
            />
          </div>
        </Slider>
      </div>

      {/* Hero Section */}
      <section className="hero">
        <h2>Welcome to Our Hospital 🏥</h2>
        <p>
          Compassionate care, cutting-edge technology, and trusted doctors at
          your service. Book appointments and manage health with ease.
        </p>
        <button className="hero-btn" onClick={() => navigate("/doctors")}>
          Find a Doctor
        </button>
      </section>

      {/* Quick Access */}
      <section className="quick-access">
        <h2>Quick Access</h2>
        <p>Navigate easily through the hospital system</p>

        <div className="card-container">
          <div className="card">
            <MedicalServicesIcon className="card-icon doctors" />
            <h3>Doctors</h3>
            <p>View all doctors and book appointments</p>
            <button onClick={() => navigate("/doctors")}>Explore</button>
          </div>

          <div className="card">
            <EventAvailableIcon className="card-icon appointments" />
            <h3>Appointments</h3>
            <p>Manage your upcoming appointments</p>
            <button onClick={() => navigate("/appointments")}>Manage</button>
          </div>

          <div className="card">
            <PeopleIcon className="card-icon patients" />
            <h3>Patients</h3>
            <p>View patient records and history</p>
            <button onClick={() => navigate("/patients")}>View</button>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services">
        <h2>Our Hospital Services</h2>
        <p>We provide world-class medical facilities for your health and safety</p>

        <div className="service-container">
          <div className="service-card">
            <EmergencyIcon className="service-icon" />
            <h3>Emergency Care</h3>
            <p>
              24/7 emergency services with highly trained staff and modern
              facilities.
            </p>
          </div>

          <div className="service-card">
            <MedicationIcon className="service-icon" />
            <h3>Pharmacy</h3>
            <p>
              Well-stocked pharmacy providing medicines and healthcare
              essentials.
            </p>
          </div>

          <div className="service-card">
            <ScienceIcon className="service-icon" />
            <h3>Laboratory</h3>
            <p>Advanced diagnostic labs for accurate and quick health reports.</p>
          </div>

          <div className="service-card">
            <HealingIcon className="service-icon" />
            <h3>ICU & Surgery</h3>
            <p>
              State-of-the-art ICU and operation theaters with expert doctors.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section about">
            <h3>Smart Hospital</h3>
            <p>
              Delivering world-class healthcare with compassion, technology, and
              trust. Your health is our priority.
            </p>
          </div>

          <div className="footer-section links">
            <h3>Quick Links</h3>
            <ul>
              <li onClick={() => navigate("/")}>Home</li>
              <li onClick={() => navigate("/doctors")}>Doctors</li>
              <li onClick={() => navigate("/appointments")}>Appointments</li>
              <li onClick={() => navigate("/patients")}>Patients</li>
            </ul>
          </div>

          <div className="footer-section contact">
            <h3>Contact Us</h3>
            <p>Email: info@smarthospital.com</p>
            <p>Phone: +91 98765 43210</p>
            <p>Address: 123 Health Street, City, India</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Smart Hospital | All Rights Reserved</p>
        </div>
      </footer>

      {/* ✅ Floating SMS Button */}
      <a
        href="sms:+919876543210?body=Hello%20Smart%20Hospital%2C%20I%20need%20help!"
        className="sms-float"
      >
        <SmsIcon className="sms-icon" />
      </a>

      {/* ✅ Floating WhatsApp Button */}
      <a
        href="https://wa.me/919876543210?text=Hello%20Smart%20Hospital%2C%20I%20need%20help!"
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
      >
        <WhatsAppIcon className="whatsapp-icon" />
      </a>
    </div>
  );
};

export default Home;

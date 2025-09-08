import React from "react";
import "./Contact.css";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import mapimg from "../assets/map.png";

const Contact = () => {
  return (
    <div className="contact-page">
      
      {/* Hero Section */}
      <section className="contact-hero">
        <h1>Contact Us 📩</h1>
        <p style={{color:"white"}}>We’d love to hear from you! Reach out anytime.</p>
      </section>

      {/* Contact Content */}
      <section className="contact-container">
        {/* Contact Form */}
        <div className="contact-form">
          <h2>Send us a Message</h2>
          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit" className="btn">Send Message</button>
          </form>
        </div>

        {/* Contact Details */}
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p><FaPhoneAlt /> +91 98765 43210</p>
          <p><FaEnvelope /> support@deliciousfood.com</p>
          <p><FaMapMarkerAlt /> Hyderabad, India</p>

          {/* Google Map */}
          <div className="map-container">
            <iframe
              title="map"
              src={mapimg}
              width="100%"
              height="250"
              style={{ border: "0" }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

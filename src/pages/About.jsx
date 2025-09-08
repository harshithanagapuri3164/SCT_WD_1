import React from "react";
import "./About.css";
import ArjunImg from "../assets/arjun.jpeg";
import snehaImg from "../assets/sneha.jpeg";
import RohitImg from "../assets/rohit.jpeg";

const teamMembers = [
  {
    id: 1,
    name: "Arjun Kumar",
    role: "Founder & Head Chef",
    image: ArjunImg
  },
  {
    id: 2,
    name: "Sneha Sharma",
    role: "Co-Founder & Manager",
    image: snehaImg
  },
  {
    id: 3,
    name: "Rohit Verma",
    role: "Marketing Head",
    image: RohitImg
  },
];

const About = () => {
  return (
    <div className="about-page">
      
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>About DeliciousFood 🍴</h1>
          <p style={{color:"white"}}>We bring you flavors that make life delicious.</p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision">
        <h2>Our Mission & Vision</h2>
        <div className="mission-content">
          <p>
            At <b>DeliciousFood</b>, our mission is to serve fresh, tasty, and
            high-quality meals that bring joy to every bite. We aim to blend
            traditional recipes with modern flavors to create unforgettable
            dining experiences.
          </p>
          <p>
            Our vision is to become the most trusted online food brand by
            prioritizing customer happiness, sustainability, and innovation in
            every dish we serve.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className="team">
        <h2>Meet Our Team</h2>
        <div className="team-grid">
          {teamMembers.map((member) => (
            <div className="team-card" key={member.id}>
              <img src={member.image} alt={member.name} />
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;


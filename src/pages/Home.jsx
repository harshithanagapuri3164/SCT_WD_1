import React from "react";
import "./Home.css";
import pizzaImg from "../assets/pizza.jpeg";
import burgerImg from "../assets/burger.jpeg";
import pastaImg from "../assets/pastha.jpeg";
import { FaUtensils, FaTruck, FaSmile } from "react-icons/fa";

const Home = () => {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Delicious Food at Your Doorstep 🍔</h1>
          <p style={{color:"white"}}>Order your favorite meals online and enjoy the taste of happiness.</p>
          <a href="/menu" className="btn">Explore Menu</a>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="featured">
        <h2>Our Best Sellers</h2>
        <div className="featured-cards">
          <div className="card">
            <img src={pizzaImg} alt="Pizza" />
            <h3>Cheesy Pizza</h3>
            <p>Freshly baked with mozzarella & herbs.</p>
          </div>
          <div className="card">
            <img src={burgerImg} alt="Burger" />
            <h3>Juicy Burger</h3>
            <p>Loaded with flavors & crispiness.</p>
          </div>
          <div className="card">
            <img src={pastaImg} alt="Pasta" />
            <h3>Italian Pasta</h3>
            <p>Creamy & delicious with authentic taste.</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose">
        <h2>Why Choose Us?</h2>
        <div className="why-grid">
          <div className="why-item">
            <FaUtensils size={40} />
            <h3>Fresh Ingredients</h3>
            <p>We serve only fresh & healthy meals.</p>
          </div>
          <div className="why-item">
            <FaTruck size={40} />
            <h3>Fast Delivery</h3>
            <p>Hot & fresh food delivered in 30 mins.</p>
          </div>
          <div className="why-item">
            <FaSmile size={40} />
            <h3>Happy Customers</h3>
            <p>Trusted by thousands of foodies.</p>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="reviews">
        <h2>What Our Customers Say</h2>
        <div className="review-list">
          <div className="review">
            <p>“The pizza was absolutely delicious! Will order again.”</p>
            <h4>- Ramesh</h4>
          </div>
          <div className="review">
            <p>“Fast delivery and great quality food. Highly recommend!”</p>
            <h4>- Priya</h4>
          </div>
          <div className="review">
            <p>“The best pasta in town. So creamy and authentic.”</p>
            <h4>- Aarav</h4>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;






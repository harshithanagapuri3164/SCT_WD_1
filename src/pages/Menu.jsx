import React from "react";
import "./Menu.css";
import pizzaImg from "../assets/pizza.jpeg";
import burgerImg from "../assets/burger.jpeg";
import pastaImg from "../assets/pastha.jpeg";
import tacosImg from "../assets/tacos.jpeg";
import saladImg from "../assets/salad.jpeg";
import sandwichImg from "../assets/sandwich.jpeg";

const menuItems = [
  {
    id: 1,
    name: "Cheesy Pizza",
    description: "Loaded with mozzarella, herbs & fresh veggies.",
    price: "₹299",
    image: pizzaImg
  },
  {
    id: 2,
    name: "Juicy Burger",
    description: "Double patty with crispy lettuce & cheese.",
    price: "₹199",
    image: burgerImg
  },
  {
    id: 3,
    name: "Creamy Pasta",
    description: "Italian pasta with white sauce & spices.",
    price: "₹249",
    image: pastaImg
  },
  {
    id: 4,
    name: "Spicy Tacos",
    description: "Mexican tacos with chicken & salsa.",
    price: "₹179",
    image: tacosImg
  },
  {
    id: 5,
    name: "Fresh Salad",
    description: "Green salad with lettuce, cucumber & olives.",
    price: "₹149",
    image: saladImg
  },
  {
    id: 6,
    name: "Grilled Sandwich",
    description: "Cheesy sandwich with grilled perfection.",
    price: "₹159",
    image: sandwichImg
  },
];

const Menu = () => {
  return (
    <div className="menu-page">
      <h1 className="menu-title">Our Delicious Menu 🍴</h1>
      <p className="menu-subtitle">Choose from a wide range of mouth-watering dishes</p>

      <div className="menu-grid">
        {menuItems.map((item) => (
          <div className="menu-card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <div className="menu-info">
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <div className="menu-footer">
                <span className="price">{item.price}</span>
                <button className="btn">Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;


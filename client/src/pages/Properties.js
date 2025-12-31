import React from "react";
import "../styles/Properties.css";

import modern from "../assets/modern.jpg";
import chouf from "../assets/chouf.jpg";
import hero from "../assets/hero.png";
import home from "../assets/home.png";
import beirut from "../assets/beirutt.jpg";

function Properties() {
  const apartments = [
    { id: 1, img: modern, title: "Modern Apartment", location: "Beirut", price: "$350,000" },
    { id: 2, img: home, title: "City Apartment", location: "Downtown Beirut", price: "$280,000" },
    { id: 3, img: chouf, title: "Mountain House", location: "Chouf", price: "$320,000" },
    { id: 4, img: beirut, title: "Beirut Apartment", location: "Beirut", price: "$410,000" },
    { id: 5, img: hero, title: "Luxury House", location: "Dbayeh", price: "$520,000" },
    { id: 6, img: modern, title: "Premium Apartment", location: "Tripoli", price: "$300,000" }
  ];

  return (
    <div className="properties">
      <h1>Available Apartments</h1>
      <div className="properties-grid">
        {apartments.map((apt) => (
          <div key={apt.id} className="property-card">
            <img src={apt.img} alt={apt.title} className="property-img"/>
            <h3>{apt.title}</h3>
            <p className="location">{apt.location}</p>
            <p className="price">{apt.price}</p>
            <button className="contact-btn">Contact Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Properties;

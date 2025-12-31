import React from "react";
import { Link } from "react-router-dom";
import "../styles/Properties.css";
import imgModern from "../assets/modern.jpg";
import imgSea from "../assets/sea.jpg";
import imgSaida from "../assets/saida.jpg";
import imgChouf from "../assets/chouf.jpg";
import imgHome from "../assets/home.png";
import imgBeirut from "../assets/beirutt.jpg";

const properties = [
  {
    id: 1,
    title: "Modern Apartment",
    location: "Beirut, Lebanon",
    price: "$350,000",
    beds: 3,
    baths: 2,
    img: imgModern,
  },
  {
    id: 2,
    title: "Luxury Seaside Apartment",
    location: "Saida, Lebanon",
    price: "$450,000",
    beds: 4,
    baths: 3,
    img: imgSaida,
  },
  {
    id: 3,
    title: "Sea View Residence",
    location: "Jounieh, Lebanon",
    price: "$480,000",
    beds: 3,
    baths: 2,
    img: imgSea,
  },
  {
    id: 4,
    title: "Mountain View House",
    location: "Chouf, Lebanon",
    price: "$260,000",
    beds: 3,
    baths: 2,
    img: imgChouf,
  },
  {
    id: 5,
    title: "City Center Flat",
    location: "Beirut, Lebanon",
    price: "$220,000",
    beds: 2,
    baths: 1,
    img: imgBeirut,
  },
  {
    id: 6,
    title: "Spacious Family Home",
    location: "Dbayeh, Lebanon",
    price: "$800,000",
    beds: 5,
    baths: 4,
    img: imgHome,
  },
];

function Services() {
  return (
    <div className="page">
      <h1>Available Properties</h1>
      <div className="properties-grid">
        {properties.map((p) => (
          <div key={p.id} className="property-card">
            <div className="property-img-wrapper">
              <img src={p.img} alt={p.title} className="property-img-real" />
            </div>
            <h3>{p.title}</h3>
            <p className="location">{p.location}</p>
            <p className="price">{p.price}</p>
            <p className="details">
              {p.beds} beds · {p.baths} baths
            </p>
            <div className="card-actions">
              <Link to={`/properties/${p.id}`} className="btn btn-link p-0">
                View Details
              </Link>
              <button className="btn btn-outline-primary btn-sm rounded-pill">
                Contact Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;

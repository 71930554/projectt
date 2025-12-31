import React, { useState } from "react";
import "../styles/Home.css";
import HeroImg from "../assets/hero.png";

import modern from "../assets/modern.jpg";
import chouf from "../assets/chouf.jpg";
import homeImg from "../assets/home.png";

function Home() {
  const [filters, setFilters] = useState({
    location: "",
    propertyType: "",
    priceRange: "",
  });

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Search filters: " + JSON.stringify(filters));
  };

  const featured = [
    {
      id: 1,
      title: "Modern Apartment",
      location: "Beirut",
      price: "$350,000",
      image: modern,
    },
    {
      id: 2,
      title: "Sea View Residence",
      location: "Jounieh",
      price: "$480,000",
      image: homeImg,
    },
    {
      id: 3,
      title: "Family Home",
      location: "Tripoli",
      price: "$250,000",
      image: chouf,
    },
  ];

  return (
    <div className="home">
      <section className="hero container">
        <div className="row align-items-center">
          <div className="col-lg-6 hero-left">
            <h1 className="hero-title">
              Find Your <br /> Dream Home
            </h1>
            <p className="hero-text">
              Browse properties for sale and rent across Lebanon. Filter by
              location, type and budget in seconds.
            </p>
            <button className="btn btn-primary px-4 py-2 rounded-pill hero-btn">
              Browse Listings
            </button>
          </div>
          <div className="col-lg-6 hero-right text-center mt-4 mt-lg-0">
            <img
              src={HeroImg}
              alt="Modern house"
              className="hero-image img-fluid"
            />
          </div>
        </div>
      </section>

      <section className="search-section container">
        <form className="search-form" onSubmit={handleSubmit}>
          <select
            name="location"
            value={filters.location}
            onChange={handleChange}
            className="form-select"
          >
            <option value="">Location</option>
            <option value="Beirut">Beirut</option>
            <option value="Tripoli">Tripoli</option>
            <option value="Saida">Saida</option>
          </select>

          <select
            name="propertyType"
            value={filters.propertyType}
            onChange={handleChange}
            className="form-select"
          >
            <option value="">Property Type</option>
            <option value="Apartment">Apartment</option>
            <option value="Villa">Villa</option>
            <option value="House">House</option>
          </select>

          <select
            name="priceRange"
            value={filters.priceRange}
            onChange={handleChange}
            className="form-select"
          >
            <option value="">Price Range</option>
            <option value="0-100k">0 - 100,000</option>
            <option value="100k-300k">100,000 - 300,000</option>
            <option value="300k+">300,000+</option>
          </select>

          <button type="submit" className="btn btn-primary rounded-pill px-4">
            Search
          </button>
        </form>
      </section>

      <section className="home-section container">
        <h2>Why Choose Us</h2>
        <div className="cards-row">
          <div className="info-card">
            <h3>Trusted Agents</h3>
            <p>Work with experienced local agents who know the market well.</p>
          </div>
          <div className="info-card">
            <h3>Verified Listings</h3>
            <p>All properties are reviewed and verified before they go live.</p>
          </div>
          <div className="info-card">
            <h3>Easy Search</h3>
            <p>Find the right home fast with powerful filters and maps.</p>
          </div>
        </div>
      </section>

      <section className="home-section container">
        <h2>Featured Properties</h2>
        <div className="cards-row">
          {featured.map((item) => (
            <div key={item.id} className="property-card">
              <img
                src={item.image}
                alt={item.title}
                className="property-img"
              />
              <h3>{item.title}</h3>
              <p className="location">{item.location}</p>
              <p className="price">{item.price}</p>
              <button className="btn btn-outline-primary rounded-pill">
                Contact Now
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;

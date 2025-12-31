import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Properties from "./pages/Properties"; // ← مهم جداً

function App() {
  return (
    <div className="app-root d-flex flex-column">
      <Navbar />
      <main className="app-main flex-fill">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/properties" element={<Properties />} /> 
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;

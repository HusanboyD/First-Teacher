import React, { useState } from "react";
import Logo from "../Logo/birinchi.png";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa"; 

const navItems = [
  { hash: "#home", label: "Asosiy Sahifa" },
  { hash: "#tadbirlar", label: "Tadbirlar" },
  { hash: "#oquvchilar", label: "O'quvchilar" },
  { hash: "#bilimlar", label: "Bilimlar Bo‘stoni" },
  { hash: "#ustoz", label: "Ustoz Haqida" },
  { hash: "#universitetlar", label: "Universitetlar" },
];

const Navbarr = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const handleMobileClick = (index, hash, e) => {
    e.preventDefault(); // sahifa darrov sakramasin
    setHoveredIndex(index); // animatsiya boshlansin

    // 0.4s (400ms) kutib keyin menyu yopiladi
    setTimeout(() => {
      setMenuOpen(false);
      setHoveredIndex(null);
      window.location.hash = hash; // keyin sahifa scroll qilinadi
    }, 500);
  };

  return (
    <nav className="navbar navbar-expand-lg bg-blacke fixed-top custom-navbar">
      <div className="container h-100 d-flex align-items-center justify-content-between">
        
        {/* Logo */}
        <Link className="navbar-brand" to={{ pathname: "/", hash: "#home" }}>
          <img src={Logo} alt="Logo" className="logo-img" />
        </Link>

        {/* Mobil menyu tugmasi */}
        <div className="d-lg-none" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? (
            <FaTimes size={28} className="text-white cursor-pointer" />
          ) : (
            <FaBars size={28} className="text-white cursor-pointer" />
          )}
        </div>

        {/* Laptop menyu */}
        <div className="collapse navbar-collapse justify-content-end">
          <ul className="navbar-nav gap-4 align-items-center">
            {navItems.map((item, index) => (
              <li
                className={`nav-item position-relative ${hoveredIndex === index ? "active" : ""}`}
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <Link
                  className="nav-link custom-link fs-5 double-border-link"
                  to={{ pathname: "/", hash: item.hash }}
                >
                  <span className="line-top"></span>
                  <span className="line-top2"></span>
                  <span className="line-bottom"></span>
                  <span className="line-bottom2"></span>
                  <span className="line-left"></span>
                  <span className="line-left2"></span>
                  <span className="line-right"></span>
                  <span className="line-right2"></span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobil menyu */}
      <div className={`mobile-menu d-lg-none ${menuOpen ? "active" : ""}`}>
        <ul className="list-unstyled text-center m-0 p-0">
          {navItems.map((item, index) => (
            <li
              key={index}
              className={`py-3 border-bottom ${hoveredIndex === index ? "active" : ""}`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <Link
                className="nav-link custom-link fs-5 double-border-link text-white"
                to={{ pathname: "/", hash: item.hash }}
                onClick={(e) => handleMobileClick(index, item.hash, e)}
              >
                <span className="line-top"></span>
                <span className="line-top2"></span>
                <span className="line-bottom"></span>
                <span className="line-bottom2"></span>
                <span className="line-left"></span>
                <span className="line-left2"></span>
                <span className="line-right"></span>
                <span className="line-right2"></span>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbarr;

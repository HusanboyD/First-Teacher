import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaLightbulb, FaGlobe } from 'react-icons/fa';


const Footer = () => {
  return (
    <footer className="footer bg-dark text-white p-2 text-center">
      <div className="container">
        <p className="fs-6 mb-1">
          <FaLightbulb className="me-2 text-info" />
          "Har bir savol — yangi imkoniyat."
        </p>
        <p className="fs-6 mb-0">
          <FaGlobe className="me-2 text-success" />
          Bilim sari safaringiz hech to‘xtamasin!
        </p>
      </div>
    </footer>
  );
}

export default Footer;

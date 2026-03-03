
import React from 'react';
import Picture from '../Logo/picture.jpg';
import teacher from '../Logo/icons8-teacher-100.png';
import Books from '../Logo/bookss.gif';
import Man from '../Logo/man.png';

import PicturePage from '../helper/Tadbilar'
import OquvchilarPage from '../helper/Oquvchilar'
import TestPage from '../helper/TestPage'
import OqtuvvchiXaqida from '../helper/OqtuvvchiXaqida'
import UniversitetlarXaqida from '../helper/Universitetlar'

import './Home.css';  // 👈 Yangi qo‘shilgan

const Home = () => {
  return (
    <div>
      <div id="home" className="position-relative w-100 vh-100" style={{ backgroundImage: `url(${Picture})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        
        {/* Matnli bo'lim */}
        <div className="position-absolute top-50 start-0 translate-middle-y ps-10 text-white" style={{ zIndex: 2 }}>
          <p className="fs-3 fw-bold mb-2 fade-left">Kelajak bilim bilan quriladi</p>
          <h1 className="display-4 fw-bold mb-4 fade-right-rotate">Birinchi Ustozim</h1>
          <a className="btn fade-left" href="#ustoz">
            <span className="text text-1">Ustoz Haqida</span>
            <span className="text text-2" aria-hidden="true">Ustoz Haqida</span>
          </a>
        </div>

        {/* Uchtalik bo'lim */}
        <div className="position-absolute bottom-0 start-50 translate-middle-x mb-5 d-flex justify-content-center gap-4 flex-wrap w-100 px-4" style={{ zIndex: 2 }}>
          {/* 1 */}
          <div className="d-flex align-items-center text-white p-3 custom-section">
            <div className="me-3 h-100 d-flex align-items-center">
              <img src={Man} alt="O'quvchi rasmi" className="h-100" style={{ objectFit: 'cover', borderRadius: '8px' }} />
            </div>
            <div className="d-flex flex-column justify-content-between h-100 py-1">
              <h1 className="fs-2 fw-bold mb-1">O'quvchilar bo'limi</h1>
              <a href='#oquvchilar' className="text-warning text-decoration-none fs-4">Kirish</a>
            </div>
          </div>
          {/* 2 */}
          <div className="d-flex align-items-center text-white p-3 custom-section">
            <div className="me-3 h-100 d-flex align-items-center">
              <img src={teacher} alt="O'qituvchi" className="h-100" style={{ objectFit: 'cover', borderRadius: '8px' }} />
            </div>
            <div className="d-flex flex-column justify-content-between h-100 py-1">
              <h1 className="fs-2 fw-bold mb-1">Talimdagi Yangiliklar</h1>
              <a href='#bilimlar' className="text-warning text-decoration-none fs-4">Kirish</a>
            </div>
          </div>
          {/* 3 */}
          <div className="d-flex align-items-center text-white p-3 custom-section">
            <div className="me-3 h-100 d-flex align-items-center">
              <img src={Books} alt="Kitoblar" className="h-100" style={{ objectFit: 'cover', borderRadius: '8px' }} />
            </div>
            <div className="d-flex flex-column justify-content-between h-100 py-1">
              <h1 className="fs-2 fw-bold mb-1">Kitoblar Bo'limi</h1>
              <a href='#bilimlar' className="text-warning text-decoration-none fs-4">Kirish</a>
            </div>
          </div>
        </div>
      </div>

      <div id="tadbirlar"><PicturePage /></div>
      <div id="oquvchilar"><OquvchilarPage /></div>
      <div id="bilimlar"><TestPage /></div>
      <div id="ustoz"><OqtuvvchiXaqida /></div>
      <div id="universitetlar"><UniversitetlarXaqida /></div>
    </div>
  );
};

export default Home;

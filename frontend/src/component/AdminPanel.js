import React, { useState } from "react";
import Oquvchilarpage from "../adminpanel/OquvchilarAdmin";
import Tadbirlarpage from "../adminpanel/Tadbirlaradmin";
import OqishKitob from "../adminpanel/Oqishkitob";
import Oqishtest from "../adminpanel/Oqishtest";
import Onatilitest from "../adminpanel/Onatilitest";
import Onatilikitob from "../adminpanel/Onatilikitob";
import MatematikaKitob from "../adminpanel/Matematikkitob";
import Matematikatest from "../adminpanel/Matematikstest";

// UPDATE sahifalarini alohida nom bilan import qilamiz
import MatematikaUpdate from "../adminpanel/update/Matemaikaupdate";
import OnatiliUpdate from "../adminpanel/update/Onatilliupdate";
import OqishUpdate from "../adminpanel/update/Oqishupdate";
import TadbirlarUpdate from "../adminpanel/update/Tadbirlarupdate";
import OquvchilarUpdate from "../adminpanel/update/Oquvchilarupdate";

// Test update sahifalari
import MatematikaTestUpdate from "../adminpanel/update/Matematiketestupdate";
import OnatiliTestUpdate from "../adminpanel/update/Onatilitestupdate";
import OqishTestUpdate from "../adminpanel/update/Oqishupdatetest";

// Test Delete sahifalari
import TadbirlarDelete from "../adminpanel/Delete/Tadbirlardelete";
import OquvchilarDelete from "../adminpanel/Delete/Oquvchidelete";

const AdminPanel = () => {
  const [pages, changepage] = useState(0);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const page = [
    <OqishKitob />, <Oqishtest />, <Onatilikitob />, <Onatilitest />,
    <MatematikaKitob />, <Matematikatest />, <Oquvchilarpage />, <Tadbirlarpage />,
    <MatematikaUpdate />, <OnatiliUpdate />, <OqishUpdate />, <TadbirlarUpdate />, <OquvchilarUpdate />,
    <MatematikaTestUpdate />, <OnatiliTestUpdate />, <OqishTestUpdate />,
    <TadbirlarDelete />, <OquvchilarDelete />,
  ];

  const handlePageChange = (index) => {
    if (index >= 0 && index < page.length) {
      changepage(index);
      if (window.innerWidth < 768) setMobileSidebarOpen(false);
    }
  };

  return (
    <div>
      {/* Mobile Navbar */}
      <nav className="navbar bg-primary text-white d-md-none d-flex align-items-center vh-12 p-2 mb-0">
        <button
          className="btn btn-light mt-12 "
          onClick={() => setMobileSidebarOpen((prev) => !prev)}
        >
          ☰ Boshqaruv Paneli
        </button>
      </nav>

      {/* Mobile Sidebar */}
   {/* Mobile Sidebar */}
{mobileSidebarOpen && (
  <div
    className="mobile-sidebar bg-white position-fixed top-0 start-0 w-100 h-100 p-3"
    style={{
      zIndex: 9999, // Eng yuqori ustunlik berish
      overflowY: "auto", // Agar tugmalar ko‘p bo‘lsa scroll qo‘shish
    }}
  >
    <button
      className="btn btn-danger mb-3 w-100"
      onClick={() => setMobileSidebarOpen(false)}
    >
      ❌ Yopish
    </button>
    <div className="d-flex flex-column gap-2">
      <button className="btn btn-outline-primary w-100" onClick={() => handlePageChange(0)}>O'qish Kitob</button>
      <button className="btn btn-outline-primary w-100" onClick={() => handlePageChange(1)}>O'qish Test</button>
      <button className="btn btn-outline-primary w-100" onClick={() => handlePageChange(2)}>Ona Tili Kitob</button>
      <button className="btn btn-outline-primary w-100" onClick={() => handlePageChange(3)}>Ona Tili Test</button>
      <button className="btn btn-outline-primary w-100" onClick={() => handlePageChange(4)}>Matematika Kitob</button>
      <button className="btn btn-outline-primary w-100" onClick={() => handlePageChange(5)}>Matematika Test</button>
      <button className="btn btn-outline-success w-100" onClick={() => handlePageChange(6)}>O‘quvchilar</button>
      <button className="btn btn-outline-warning w-100" onClick={() => handlePageChange(7)}>Tadbirlar</button>

      <hr />
      <button className="btn btn-danger w-100" onClick={() => handlePageChange(8)}>Matematika Update</button>
      <button className="btn btn-danger w-100" onClick={() => handlePageChange(9)}>Ona Tili Update</button>
      <button className="btn btn-danger w-100" onClick={() => handlePageChange(10)}>O‘qish Update</button>
      <button className="btn btn-danger w-100" onClick={() => handlePageChange(11)}>Tadbirlar Update</button>
      <button className="btn btn-danger w-100" onClick={() => handlePageChange(12)}>O‘quvchilar Update</button>

      <hr />
      <button className="btn btn-dark w-100" onClick={() => handlePageChange(13)}>Matematika Test Update</button>
      <button className="btn btn-dark w-100" onClick={() => handlePageChange(14)}>Ona Tili Test Update</button>
      <button className="btn btn-dark w-100" onClick={() => handlePageChange(15)}>O‘qish Test Update</button>
      <button className="btn btn-dark w-100" onClick={() => handlePageChange(16)}>Tadbirlar O'chirish</button>
      <button className="btn btn-dark w-100" onClick={() => handlePageChange(17)}>O'quvchilar o'chirish</button>
    </div>
  </div>
)}


      {/* Desktop Layout */}
      <div className="kor30 row d-none d-md-flex">
        <div className="col-3 bg-whitee min-vh-100 p-3">
          <h2 className="text-center text-white mb-4 mt-12">Boshqaruv Paneli</h2>
          <div className="d-flex flex-column gap-3 ms-5  ">
            <button className="btn btn-outline-primary" onClick={() => handlePageChange(0)}>O'qish Kitob</button>
            <button className="btn btn-outline-primary" onClick={() => handlePageChange(1)}>O'qish Test</button>
            <button className="btn btn-outline-primary" onClick={() => handlePageChange(2)}>Ona Tili Kitob</button>
            <button className="btn btn-outline-primary" onClick={() => handlePageChange(3)}>Ona Tili Test</button>
            <button className="btn btn-outline-primary" onClick={() => handlePageChange(4)}>Matematika Kitob</button>
            <button className="btn btn-outline-primary" onClick={() => handlePageChange(5)}>Matematika Test</button>
            <button className="btn btn-outline-success" onClick={() => handlePageChange(6)}>O‘quvchilar</button>
            <button className="btn btn-outline-warning" onClick={() => handlePageChange(7)}>Tadbirlar</button>

            <hr />
            <button className="btn btn-danger" onClick={() => handlePageChange(8)}>Matematika Update</button>
            <button className="btn btn-danger" onClick={() => handlePageChange(9)}>Ona Tili Update</button>
            <button className="btn btn-danger" onClick={() => handlePageChange(10)}>O‘qish Update</button>
            <button className="btn btn-danger" onClick={() => handlePageChange(11)}>Tadbirlar Update</button>
            <button className="btn btn-danger" onClick={() => handlePageChange(12)}>O‘quvchilar Update</button>

            <hr />
            <button className="btn btn-dark" onClick={() => handlePageChange(13)}>Matematika Test Update</button>
            <button className="btn btn-dark" onClick={() => handlePageChange(14)}>Ona Tili Test Update</button>
            <button className="btn btn-dark" onClick={() => handlePageChange(15)}>O‘qish Test Update</button>
            <button className="btn btn-dark" onClick={() => handlePageChange(16)}>Tadbirlar O'chirish</button>
            <button className="btn btn-dark" onClick={() => handlePageChange(17)}>O'quvchilar o'chirish</button>
          </div>
        </div>

        <div className="col-9 p-4 mt-12">{page[pages]}</div>
      </div>

      {/* Mobile content */}
      <div className="d-md-none p-4 ">{page[pages]}</div>
    </div>
  );
};

export default AdminPanel;

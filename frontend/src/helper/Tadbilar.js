import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import SummaryApi from "../common/index"; // ✅ backend URL


const Tadbilar = () => {
  const [tadbilar, setTadbilar] = useState([]);
  const [currentIndexes, setCurrentIndexes] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios({
          url: SummaryApi.tadbirlarget.url,
          method: SummaryApi.tadbirlarget.method,
        });
        console.log("Backend javobi:", res.data);
        setTadbilar(res.data.data || []);
      } catch (err) {
        console.error("❌ Tadbirlarni olishda xatolik:", err);
      }
    };

    fetchData();
  }, []);

  // Slideshow uchun
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndexes((prevIndexes) => {
        const updated = {};
        tadbilar.forEach((item) => {
          const current = prevIndexes[item._id] || 0;
          updated[item._id] =
            item.multipleImages?.length > 0
              ? (current + 1) % item.multipleImages.length
              : 0;
        });
        return updated;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [tadbilar]);

  return (
    <div
      className="container py-4 mt-5 scroll-container"
      style={{ height: "110vh", overflowY: "auto" }}
    >
      <h1 className="mt-5 text-center mb-2 tadbir-title">
        Boshlang‘ich Maktab Hayotidan Unutilmas Lahzalar
      </h1>
      <p className="text-center w-90 mb-5 mt-3 tadbir-subtitle">
        Ushbu sahifada siz maktab hayotining eng nurli onlari, quvonchli
        bayramlari va bolalarimizning yorqin tabassumlarini ko‘rasiz. Ota-onalar,
        ustozlar va o‘quvchilar birgalikda yaratgan ushbu lahzalar — mehr,
        do‘stlik va kelajakka ishonch timsolidir.
      </p>

      <div className="row g-4">
        {tadbilar.map((item) => (
          <div key={item._id} className="col-6 col-md-4">
            <Link
              to="/Tadbirlarmore"
              state={item}
              className="text-decoration-none"
            >
              <div className="card h-100 shadow-sm position-relative overflow-hidden yoqchegare">
                <img
                  src={
                    item.multipleImages &&
                    item.multipleImages[currentIndexes[item._id] || 0]
                  }
                  className="card-img-top yoqchegare"
                  style={{ height: "500px", objectFit: "cover" }}
                  alt={`Tadbir ${item._id}`}
                />
                <div
                  className="overlay-text p-3"
                  style={{ background: item.bgColor }}
                >
                  <h5 className="overlay-title mb-1">{item.title}</h5>
                  <p className="overlay-desc mb-0">{item.text}</p>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tadbilar;

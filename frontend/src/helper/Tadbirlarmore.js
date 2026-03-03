import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import TAdbirlarzali from "../Logo/tadbirlarzali.jpg";
import Tadbirlar from "./qoshimchacsslar/tadbirlar.css";

const Tadbirlarmore = () => {
  const location = useLocation();
  const {
    title,
    text,
    multipleImages = [],
    moreText,
    videos = [],
    videoText,
    sherlarsarlavha = [],
    sherlarttext = [],
  } = location.state || {};

  const [currentIndex, setCurrentIndex] = useState(0);
  const totalImages = multipleImages.length;
  const imgRef = useRef(null);

  useEffect(() => {
    if (totalImages === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === totalImages - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(interval);
  }, [totalImages]);

  if (!title) return <p className="text-center mt-5">Tadbir topilmadi</p>;

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? totalImages - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev === totalImages - 1 ? 0 : prev + 1));
  };

  const openFullscreen = () => {
    if (imgRef.current) {
      if (imgRef.current.requestFullscreen) {
        imgRef.current.requestFullscreen();
      } else if (imgRef.current.webkitRequestFullscreen) {
        imgRef.current.webkitRequestFullscreen();
      } else if (imgRef.current.msRequestFullscreen) {
        imgRef.current.msRequestFullscreen();
      }
    }
  };

  return (
    <div
      className="container-fluid py-4"
      style={{
        backgroundImage: `url(${TAdbirlarzali})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        minHeight: "100vh",
      }}
    >
      <div className="container bg-light bg-opacity-75 rounded shadow-lg p-4">
        <h1 className="mb-4 text-center fw-bold text-decoration-underline text-primary mt-4 tadbir-text-title">
          {title}
        </h1>

        {/* Rasm va matn yonma-yon (desktop), ustma-ust (mobile) */}
        <div className="p-3 rounded shadow-lg mb-4 bg-white bg-opacity-90">
          <div
            className="d-flex flex-column flex-md-row"
            style={{ alignItems: "stretch" }}
          >
            {/* Rasmlar */}
            {totalImages > 0 && (
              <div
                style={{
                  flex: "1",
                  height: "400px",
                  marginRight: "20px",
                  marginBottom: "20px",
                  position: "relative",
                }}
              >
                <img
                  ref={imgRef}
                  src={multipleImages[currentIndex]}
                  alt={`${title} ${currentIndex}`}
                  onClick={openFullscreen}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    borderRadius: "12px",
                    boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
                    cursor: "zoom-in",
                  }}
                />
                <button
                  onClick={prevImage}
                  className="btn btn-dark position-absolute nav-btn"
                  style={{
                    top: "50%",
                    left: "15px",
                    transform: "translateY(-50%)",
                    opacity: 0.7,
                  }}
                >
                  &#8249;
                </button>

                <button
                  onClick={nextImage}
                  className="btn btn-dark position-absolute nav-btn"
                  style={{
                    top: "50%",
                    right: "15px",
                    transform: "translateY(-50%)",
                    opacity: 0.7,
                  }}
                >
                  &#8250;
                </button>
              </div>
            )}

            {/* Text */}
            <div style={{ flex: "1", textAlign: "left" }}>
              <h2 className="fw-bold text-success text-decoration-underline tadbir-text-title">
                {text}
              </h2>
              <p className="tadbir-text-body">{moreText}</p>
            </div>
          </div>
        </div>

        {/* She’rlar */}
        {sherlarsarlavha.length > 0 && (
          <div
            className="mt-5 p-4 rounded bg-white bg-opacity-90"
            style={{
              border: "2px solid #28a745",
              height: "80vh",
              overflowY: "auto",
            }}
          >
            <h2 className="text-center mb-4 text-primary fw-bold tadbir-text-title">
              She’rlar
            </h2>
            <div className="row g-4">
              {sherlarsarlavha.map((sarlavha, idx) => (
                <div key={idx} className="col-12 col-md-4">
                  <div
                    className="p-3 rounded shadow-sm h-100"
                    style={{
                      background: "linear-gradient(135deg, #f0f9ff, #e0f7fa)",
                      border: "1px solid #ccc",
                    }}
                  >
                    <h5 className="fw-bold text-success mb-2 text-center tadbir-text-title">
                      {sarlavha}
                    </h5>
                    <p className="tadbir-text-body">{sherlarttext[idx]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Videolar */}
        {videos.length > 0 && (
          <div
            className="mt-5 p-4 rounded bg-white bg-opacity-90"
            style={{
              border: "2px solid #007bff",
            }}
          >
            <h2 className="text-center mb-4 text-danger fw-bold tadbir-text-title">
              Tadbir Videolari
            </h2>

            <div className="mb-4">
              <video
                controls
                className="w-100 rounded border border-3 border-dark"
                style={{ maxHeight: "500px" }}
              >
                <source src={videos[0]} type="video/mp4" />
                Sizning brauzeringiz video formatini qo‘llab-quvvatlamaydi.
              </video>
            </div>

            {videos.length > 1 && (
              <div className="row g-3 mb-3">
                {videos.slice(1).map((vid, idx) => (
                  <div key={idx} className="col-6 col-md-2">
                    <video
                      controls
                      className="w-100 rounded border border-2 border-secondary"
                      style={{ maxHeight: "120px", objectFit: "cover" }}
                    >
                      <source src={vid} type="video/mp4" />
                    </video>
                  </div>
                ))}
              </div>
            )}

            {videoText && (
              <p className="mt-3 text-center fw-semibold tadbir-text-body">
                {videoText}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Tadbirlarmore;

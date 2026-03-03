import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import questiondata from "./qoestiondata";
import Laptop from "../medaltransparent/laptope.jpg";
import { fanMedals, kasbMedals } from "../helper/Medallartestdata";
import boshlangichvideo from "../videolar/0903.mp4";
import ortavideo from "../videolar/0904.mp4";
import yuqorivideo from "../videolar/0905.mp4";
import SummaryApi from "../common"; // 🔑 shu yerda matematikatestget bor
import { Modal, Button, Form } from "react-bootstrap"; // 🔑 Modal import
import './qoshimchacsslar/Testlar.css'
const fanlar = ["Matematika", "Ona tili", "O`qish", "Ingliz tili"];
const kasblar = [
  "Advokat", "Sudya", "Avtomobil ishlab chiqarish Biznesi", "Shifokor",
  "Moda dizayneri", "Kosmonavt", "Logistika biznesi", "Qurilish biznesi",
  "Salon biznesi", "Bosh oshpaz", "Senator", "Ustoz", "Uchuvchi", "Developer",
];

const Testlar = () => {
   const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const name = queryParams.get("name");
  const defaultLevel = name ? name.toLowerCase() + "boshlangich" : "advokatboshlangich";

  const [level, setLevel] = useState(defaultLevel);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [isRotating, setIsRotating] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [showWin, setShowWin] = useState(false);

  const [showVideo, setShowVideo] = useState(false);
  const [showMedal, setShowMedal] = useState(false);

  const [backendQuestions, setBackendQuestions] = useState([]);
  const [userId, setUserId] = useState("");
  const [isValidId, setIsValidId] = useState(false);

  const [showIdModal, setShowIdModal] = useState(true);
  const [tempId, setTempId] = useState("");

  // -----------------------------
  // ID kiritishni so‘rash
  // -----------------------------
  const handleIdSubmit = async () => {
    if (!tempId) {
      setShowIdModal(false);
      return;
    }
    try {
      const res = await axios.get(SummaryApi.oquvchiGet.url);
      const allStudents = res.data?.data || [];
      const found = allStudents.find((student) => student.id === tempId);
      if (found) {
        setUserId(tempId);
        setIsValidId(true);
        alert("✅ ID tasdiqlandi!");
      } else {
        alert("❌ Bunday ID topilmadi!");
      }
    } catch (err) {
      console.error("ID tekshirishda xato:", err);
    } finally {
      setShowIdModal(false);
    }
  };

  // -----------------------------
  // Backenddan test olish
  // -----------------------------
  useEffect(() => {
    const fetchBackendData = async () => {
      try {
        if (!name) return;
        const apiMap = {
          matematika: SummaryApi.matematikatestget.url,
          "ona tili": SummaryApi.onatilitestget.url,
          "o`qish": SummaryApi.oqishtestget.url,
          "oqish": SummaryApi.oqishtestget.url,
        };
        const apiUrl = apiMap[name.toLowerCase()];
        if (!apiUrl) {
          setBackendQuestions({});
          return;
        }
        const res = await axios.get(apiUrl);
        const data = res.data?.data || [];
        const mappedData = {};
        data.forEach((doc) => {
          mappedData[name.toLowerCase() + doc.bosqich] = doc.savollar;
        });
        setBackendQuestions(mappedData);
      } catch (err) {
        console.error("Backend test data fetch error:", err);
        setBackendQuestions({});
      }
    };
    fetchBackendData();
  }, [name]);

  // 🔑 Backend bo‘lsa undan oladi
  const questions =
    (backendQuestions[level] && backendQuestions[level].length > 0)
      ? backendQuestions[level]
      : questiondata[level] || [];

  const question = questions[currentQuestion];

  // Medal aylanish
  useEffect(() => {
    const interval = setInterval(() => {
      setIsRotating(true);
      setTimeout(() => setIsRotating(false), 1000);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Tugaganda mukofot
  useEffect(() => {
    if (selectedAnswer !== null && correctCount === questions.length) {
      setShowWin(true);
    }
  }, [selectedAnswer, correctCount, questions.length]);

  // Video va medal animatsiya
  useEffect(() => {
    if (showWin) {
      setShowVideo(true);
      const medalTimer = setTimeout(() => setShowMedal(true), 1000);
      return () => clearTimeout(medalTimer);
    } else {
      setShowVideo(false);
      setShowMedal(false);
    }
  }, [showWin]);

  // -----------------------------
  // Medalni olish uchun tayyorlash
  // -----------------------------
  const rawKey = level.replace(/(boshlangich|orta|yuqori)/, "");
  const kasbKey = rawKey.charAt(0).toUpperCase() + rawKey.slice(1);
  const medalIndex = level.includes("boshlangich") ? 0 : level.includes("orta") ? 1 : 2;

  let medalImage = null;
  let medalTitle = "";
  if (fanlar.includes(kasbKey)) {
    medalImage = fanMedals[kasbKey]?.[medalIndex]?.img;
    medalTitle = fanMedals[kasbKey]?.[medalIndex]?.title;
  } else if (kasblar.includes(kasbKey)) {
    medalImage = kasbMedals[kasbKey]?.[medalIndex]?.img;
    medalTitle = kasbMedals[kasbKey]?.[medalIndex]?.title;
  }

  // -----------------------------
  // Medalni backendga yuborish
  // -----------------------------
useEffect(() => {
  if (showWin && isValidId && userId && medalTitle) {
    console.log(`🎖️ O‘quvchi [${userId}] mukofot oldi: ${level} - ${medalTitle}`);

    const sendMedal = async () => {
      try {
        const res = await axios.put(
          `${SummaryApi.OquvchimedalPut.url}/${userId}`, // ✅ ID URL ichida
          { medal: medalTitle } // ✅ faqat medal body orqali
        );
        console.log("✅ Medal backendga saqlandi:", res.data);
      } catch (err) {
        console.error("❌ Medal yuborishda xato:", err);
      }
    };

    sendMedal();
  }
}, [showWin, isValidId, userId, medalTitle, level]); // 🔑 endi faqat bitta joyda

  // Javob tanlash
  const handleAnswer = (index) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    if (question.javoblar[index].correct) {
      setFeedback("✅ To‘g‘ri javob tanladingiz!");
      setCorrectCount((prev) => prev + 1);
    } else {
      setFeedback("❌ Noto‘g‘ri javob!");
    }
  };

  const nextQuestion = () => {
    setSelectedAnswer(null);
    setFeedback("");
    setCurrentQuestion((prev) => prev + 1);
  };

  const changeLevel = (newLevel) => {
    setLevel(newLevel);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setFeedback("");
    setCorrectCount(0);
    setShowWin(false);
  };

  // -----------------------------
  // Render
  // -----------------------------
  let backgroundVideo = boshlangichvideo;
  if (level.includes("orta")) backgroundVideo = ortavideo;
  else if (level.includes("yuqori")) backgroundVideo = yuqorivideo;

  // ✅ pastdagi kod o‘zgarmaydi
  return (
    <div
      className="container-fluid vh-100 d-flex justify-content-center align-items-center pt-5 pb-5 "
      style={{
        backgroundImage: `url(${Laptop})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
            {/* Agar test yo‘q bo‘lsa */}
      {!questions.length ? (
        <p className="text-center mt-5">❌ Test topilmadi</p>
      ) : (
        <div className="card shadow-lg w-100 mt-5 husia" style={{ maxWidth: "85%" }}>
     
    
      {/* 🔑 ID so‘rash Modal */}
      <Modal show={showIdModal} backdrop="static" centered>
        <Modal.Header>
          <Modal.Title>🪪 O‘quvchi ID kiritish</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group>
              <Form.Label>ID ni kiriting (ixtiyoriy)</Form.Label>
              <Form.Control
                type="text"
                placeholder="Masalan: 12345"
                value={tempId}
                onChange={(e) => setTempId(e.target.value)}
              />
              <Form.Text className="text-muted">
                Agar kiritishni xohlamasangiz, <b>Bekor qilish</b> tugmasini bosing.
              </Form.Text>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowIdModal(false)}>
            Bekor qilish
          </Button>
          <Button variant="primary" onClick={handleIdSubmit}>
            Tasdiqlash
          </Button>
        </Modal.Footer>
      </Modal>
  
     
        <div className="row g-0">
          {/* Chap panel */}
          <div className="col-md-2 border-end bg-light p-3 d-flex flex-column">
            <div className="pastga">
            <h5 className="fw-bold text-center">📚 Bo‘limlar</h5>
            </div>
            <button
              onClick={() => changeLevel(rawKey + "boshlangich")}
              className={`btn mt-2 ${level.includes("boshlangich") ? "btn-primary" : "btn-outline-primary"}`}
            >
              Boshlang‘ich
            </button>
            <button
              onClick={() => changeLevel(rawKey + "orta")}
              className={`btn mt-2 ${level.includes("orta") ? "btn-primary" : "btn-outline-primary"}`}
            >
              O‘rta
            </button>
            <button
              onClick={() => changeLevel(rawKey + "yuqori")}
              className={`btn mt-2 ${level.includes("yuqori") ? "btn-primary" : "btn-outline-primary"}`}
            >
              Yuqori
            </button>
          </div>

          {/* O‘rta qism */}
          <div className="col-md-7">
            <div className="card-body text-center">
              <div className="d-flex flex-wrap gap-1 justify-content-center mb-3">
                {questions.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setCurrentQuestion(idx);
                      setSelectedAnswer(null);
                      setFeedback("");
                    }}
                    className={`btn kichikbtn ${currentQuestion === idx ? "btn-success" : "btn-outline-secondary"}`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
              <hr />
              <div className="border rounded p-4 mb-4">
                <h4 className="fw-bold">{currentQuestion + 1}) {question.savol}</h4>
              </div>
              <div className="d-flex flex-column gap-3">
                {question.javoblar.map((javob, index) => (
                  <button
                    key={`${question.id}-${index}`}
                    onClick={() => handleAnswer(index)}
                    className={`btn w-100 rounded-pill py-2 ${
                      selectedAnswer === null
                        ? "btn-outline-secondary"
                        : selectedAnswer === index && javob.correct
                        ? "btn-success"
                        : selectedAnswer === index && !javob.correct
                        ? "btn-danger"
                        : "btn-outline-secondary"
                    }`}
                  >
                    {index + 1}) {javob.text}
                  </button>
                ))}
              </div>

              {feedback && (
                <div className={`mt-3 fw-bold ${feedback.includes("✅") ? "text-success" : "text-danger"}`}>
                  {feedback}
                </div>
              )}

              {selectedAnswer !== null && currentQuestion < questions.length - 1 && (
                <button onClick={nextQuestion} className="btn btn-primary mt-4 rounded-pill px-4">
                  Keyingi savol →
                </button>
              )}
            </div>
          </div>

          {/* O‘ng panel */}
          <div className="col-md d-flex flex-column align-items-center justify-content-center p-3 bg-light border-start">
            {medalImage && (
              <div className="border rounded shadow-sm p-3 text-center w-100 h-100 d-flex flex-column align-items-center justify-content-center">
                <p className="fw-bold text-primary mb-2">🎯 Mukofotni yutib oling</p>
                <img src={medalImage} alt={medalTitle} className={`img-fluid mb-2 ${isRotating ? "rotating" : ""}`} style={{ maxHeight: "230px", maxWidth: "100%" }} />
                <h6 className="fw-bold textgold">
                  {medalTitle.split("").map((harf, idx) => (
                    <span key={idx} className={isRotating ? "rotating-letter" : ""} style={{ display: "inline-block", marginRight: "2px" }}>
                      {harf}
                    </span>
                  ))}
                </h6>
              </div>
            )}
          </div>
        </div>

        {/* Mukofot full screen */}
        {showWin && (
          <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center"
            style={{
              backgroundColor: "rgba(0,0,0,0.5)",
              zIndex: 1050,
              overflow: "hidden",
            }}
          >
            {/* Video orqa fonda */}
            <video
              src={backgroundVideo}
              autoPlay
              loop
              className={`position-absolute top-0 start-0 w-100 h-100 fade-in ${showVideo ? "show" : ""}`}
              style={{ objectFit: "cover", zIndex: -1 }}
            />

            {/* Ilhomlantiruvchi tabrik */}
            <h1 className="text-warning mb-3 animate__animated animate__fadeInDown">
              🌟 Ajoyib ish! 🌟
            </h1>
            <p className="fs-3 text-white text-center px-3 animate__animated animate__fadeIn">
              Siz {kasbKey} ({level.includes("boshlangich") ? "Boshlang‘ich" : level.includes("orta") ? "O‘rta" : "Yuqori"}) bo‘limining mukofotini yutdingiz!  
              <br /> Harakat va mehnatingiz natijasini ko‘rdingiz — oldinga intiling!
            </p>

            {/* Medal */}
            {showMedal && (
              <img
                src={medalImage}
                alt={medalTitle}
                className="img-fluid my-3 medal-power-bounce animate__animated animate__fadeIn"
                style={{ maxHeight: "400px", width: "auto" }}
              />
            )}

            <button
              className="btn btn-light mt-3 animate__animated animate__fadeInUp"
              onClick={() => setShowWin(false)}
            >
              Yopish
            </button>
          </div>
        )}
     </div>
       
      )}
      
    </div>
    
  );
};

export default Testlar;

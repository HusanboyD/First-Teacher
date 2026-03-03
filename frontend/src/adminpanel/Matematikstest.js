import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SummaryApi from "../common/index";

const Matematikstest = () => {
  const [bosqich, setBosqich] = useState("boshlangich");
  const [savollar, setSavollar] = useState([]);

  useEffect(() => {
    let count = 3;
    if (bosqich === "orta") count = 5;
    if (bosqich === "yuqori") count = 10;

    setSavollar(
      Array.from({ length: count }, () => ({
        savol: "",
        javoblar: Array.from({ length: 4 }, () => ({ text: "", correct: false })),
      }))
    );
  }, [bosqich]);

  const handleSavolChange = (index, value) => {
    const updated = [...savollar];
    updated[index].savol = value;
    setSavollar(updated);
  };

  const handleJavobChange = (savolIndex, javobIndex, value) => {
    const updated = [...savollar];
    updated[savolIndex].javoblar[javobIndex].text = value;
    setSavollar(updated);
  };

  const handleCorrectChange = (savolIndex, javobIndex) => {
    const updated = [...savollar];
    updated[savolIndex].javoblar = updated[savolIndex].javoblar.map((j, i) => ({
      ...j,
      correct: i === javobIndex,
    }));
    setSavollar(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      bosqich,
      savollar: savollar.map((s, idx) => ({
        id: `${bosqich}-${idx + 1}`,
        savol: s.savol,
        javoblar: s.javoblar,
      })),
    };

    try {
      const res = await fetch(SummaryApi.matematikaTest.url, {
        method: SummaryApi.matematikaTest.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        toast.success("✅ Matematik test yuborildi", { position: "top-right" });
        setBosqich("boshlangich");
        setSavollar([]);
      } else {
        const data = await res.json();
        toast.error(`❌ Xatolik: ${data.message || "Server xatosi"}`, { position: "top-right" });
      }
    } catch (error) {
      console.error(error);
      toast.error("❌ Server bilan ulanishda muammo", { position: "top-right" });
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Matematika Test Qo‘shish</h2>

      <label className="fw-bold">Bosqichni tanlang:</label>
      <select
        value={bosqich}
        onChange={(e) => setBosqich(e.target.value)}
        className="form-select mb-3"
      >
        <option value="boshlangich">Boshlang‘ich (3 ta savol)</option>
        <option value="orta">O‘rta (5 ta savol)</option>
        <option value="yuqori">Yuqori (10 ta savol)</option>
      </select>

      <form onSubmit={handleSubmit} className="d-flex flex-column gap-4">
        {savollar.map((s, i) => (
          <div key={i} className="card p-3 shadow-sm">
            <h5>Savol {i + 1}</h5>
            <input
              type="text"
              placeholder="Savol matni"
              value={s.savol}
              onChange={(e) => handleSavolChange(i, e.target.value)}
              className="form-control mb-2"
              required
            />
            {s.javoblar.map((j, jIndex) => (
              <div key={jIndex} className="d-flex align-items-center mb-2 gap-2">
                <input
                  type="text"
                  placeholder={`Javob ${jIndex + 1}`}
                  value={j.text}
                  onChange={(e) => handleJavobChange(i, jIndex, e.target.value)}
                  className="form-control"
                  required
                />
                <input
                  type="checkbox"
                  checked={j.correct}
                  onChange={() => handleCorrectChange(i, jIndex)}
                />
                <span>To‘g‘ri</span>
              </div>
            ))}
          </div>
        ))}
        <button type="submit" className="btn btn-success">Saqlash</button>
      </form>

      {/* ToastContainer */}
      <ToastContainer />
    </div>
  );
};

export default Matematikstest;

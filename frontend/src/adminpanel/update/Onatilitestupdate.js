import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SummaryApi from "../../common/index";

const Onatilitestupdate = () => {
  const [bosqich, setBosqich] = useState("boshlangich");
  const [savollar, setSavollar] = useState([]);

  // 🔹 Oldingi testlarni GET qilib olish
  useEffect(() => {
    const fetchTests = async () => {
      try {
        const res = await fetch(SummaryApi.onatilitestget.url, {
          method: SummaryApi.onatilitestget.method,
        });

        if (res.ok) {
          const resData = await res.json();

          if (resData.success) {
            const test = resData.data.find((t) => t.bosqich === bosqich);
            if (test) {
              setSavollar(test.savollar || []);
              toast.success("✅ Mavjud testlar yuklandi", { position: "top-right" });
            } else {
              setSavollar([]);
              toast.info("ℹ️ Ushbu bosqich uchun test topilmadi", { position: "top-right" });
            }
          } else {
            toast.error(`❌ Xatolik: ${resData.message || "Server xatosi"}`, {
              position: "top-right",
            });
          }
        } else {
          const errorData = await res.json();
          toast.error(`❌ Xatolik: ${errorData.message || "Server xatosi"}`, {
            position: "top-right",
          });
        }
      } catch (error) {
        console.error(error);
        toast.error("❌ Server bilan ulanishda muammo", { position: "top-right" });
      }
    };

    fetchTests();
  }, [bosqich]);

  // 🔹 Savol textini o‘zgartirish
  const handleSavolChange = (index, value) => {
    const newSavollar = [...savollar];
    newSavollar[index].savol = value;
    setSavollar(newSavollar);
  };

  // 🔹 Javob textini o‘zgartirish
  const handleJavobChange = (savolIndex, javobIndex, value) => {
    const newSavollar = [...savollar];
    newSavollar[savolIndex].javoblar[javobIndex].text = value;
    setSavollar(newSavollar);
  };

  // 🔹 Togri javobni belgilash
  const handleCorrectChange = (savolIndex, javobIndex) => {
    const newSavollar = [...savollar];
    newSavollar[savolIndex].javoblar = newSavollar[savolIndex].javoblar.map(
      (j, i) => ({ ...j, correct: i === javobIndex })
    );
    setSavollar(newSavollar);
  };

  // 🔹 Update qilish (PUT yoki PATCH)
const handleUpdate = async () => {
  try {
    console.log("🚀 PUT so‘rovi yuborilmoqda...");
    console.log("👉 URL:", SummaryApi.ontilitestput.url);
    console.log("👉 Method:", SummaryApi.ontilitestput.method);
    console.log("👉 Body:", { bosqich, savollar });

    const res = await fetch(SummaryApi.ontilitestput.url, {
      method: SummaryApi.ontilitestput.method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bosqich, savollar }),
    });

    console.log("📡 Status:", res.status);

    let data;
    try {
      data = await res.json();
      console.log("📦 Response JSON:", data);
    } catch (jsonError) {
      console.error("❌ JSON parse xatosi. Balki server HTML qaytaryapti:", jsonError);
      const text = await res.text();
      console.log("📄 Response text:", text);
      throw jsonError;
    }

    if (res.ok) {
      toast.success("✅ Test muvaffaqiyatli yangilandi", { position: "top-right" });
    } else {
      toast.error(`❌ Xatolik: ${data.message || "Server xatosi"}`, {
        position: "top-right",
      });
    }
  } catch (error) {
    console.error("❌ Catch blokida xato:", error);
    toast.error("❌ Update qilishda xatolik", { position: "top-right" });
  }
};


  return (
    <div className="container mt-4">
      <h2 className="mb-3">Ona tili test Testlarni Yangilash</h2>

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

      {savollar.length > 0 ? (
        savollar.map((s, i) => (
          <div key={i} className="card p-3 shadow-sm mb-3">
            <input
              type="text"
              className="form-control mb-2"
              value={s.savol}
              onChange={(e) => handleSavolChange(i, e.target.value)}
              placeholder={`Savol ${i + 1}`}
            />
            {s.javoblar?.map((j, jIndex) => (
              <div key={jIndex} className="d-flex align-items-center mb-2">
                <input
                  type="text"
                  className="form-control me-2"
                  value={j.text}
                  onChange={(e) => handleJavobChange(i, jIndex, e.target.value)}
                  placeholder={`Javob ${jIndex + 1}`}
                />
                <input
                  type="radio"
                  name={`correct-${i}`}
                  checked={j.correct}
                  onChange={() => handleCorrectChange(i, jIndex)}
                />
                <span className="ms-2">To‘g‘ri</span>
              </div>
            ))}
          </div>
        ))
      ) : (
        <p>Hozircha testlar mavjud emas</p>
      )}

      {savollar.length > 0 && (
        <button className="btn btn-primary" onClick={handleUpdate}>
          Yangilash
        </button>
      )}

      <ToastContainer />
    </div>
  );
};

export default Onatilitestupdate;

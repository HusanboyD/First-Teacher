import React, { useState, useEffect } from "react";
import axios from "axios";
import SummaryApi from "../../common/index";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Matemaikaupdate = () => {
  const [formData, setFormData] = useState({
    _id: "",
    bosqich: "boshlangich", // default qiymat
    title: "",
    content: "",
    note: "",
  });

  // Bosqich tanlanganda backenddan shu bosqichdagi kitobni olish
  useEffect(() => {
    const fetchKitob = async () => {
      try {
        const res = await axios.get(
          `${SummaryApi.matematikaKitobget.url}?bosqich=${formData.bosqich}`
        );

        if (res.data.data.length > 0) {
          const kitob = res.data.data[0]; // shu bosqichdagi kitobni olish
          setFormData((prev) => ({
            ...prev,
            _id: kitob._id,
            title: kitob.title,
            content: kitob.content,
            note: kitob.note,
          }));
        } else {
          // Agar shu bosqichda kitob yo‘q bo‘lsa, faqat bosqich saqlanadi
          setFormData((prev) => ({
            ...prev,
            _id: "",
            title: "",
            content: "",
            note: "",
          }));
        }
      } catch (error) {
        console.error("❌ Xatolik:", error);
        toast.error("❌ Ma’lumotni olishda muammo");
      }
    };

    fetchKitob();
  }, [formData.bosqich]);

  // Input va selectdagi o‘zgarishlarni kuzatish
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Saqlash tugmasi (PUT yoki POST)
 // Saqlash tugmasi (PUT yoki POST)
const handleSubmit = async (e) => {
  e.preventDefault();
  console.log("PUT yuborilayotgan formData:", formData); // 👈 shu yerda tekshiring
  try {
    if (!formData._id) {
      toast.error("❌ Yangilash uchun _id topilmadi");
      return;
    }

    await axios.put(SummaryApi.matematikaput.url, formData, {
      headers: { "Content-Type": "application/json" },
    });

    toast.success("✅ Kitob yangilandi");
  } catch (error) {
    console.error("❌ PUT xatosi:", error);
    toast.error("❌ Saqlashda muammo");
  }
};





  return (
    <div className="container mt-4">
      <h2 className="mb-3">Matematika Kitob Qo‘shish / Tahrirlash</h2>

      <form onSubmit={handleSubmit} className="d-flex flex-column gap-3 mt-3">
        {/* Bosqich tanlash */}
        <label className="fw-bold">Bosqichni tanlang:</label>
        <select
          name="bosqich"
          value={formData.bosqich}
          onChange={handleChange}
          className="custom-select w-25"
        >
          <option value="boshlangich">Boshlang‘ich</option>
          <option value="orta1">O‘rta 1</option>
          <option value="orta2">O‘rta 2</option>
          <option value="orta3">O‘rta 3</option>
          <option value="yuqori1">Yuqori 1</option>
          <option value="yuqori2">Yuqori 2</option>
          <option value="yuqori3">Yuqori 3</option>
          <option value="yuqori4">Yuqori 4</option>
          <option value="yuqori5">Yuqori 5</option>
        </select>

        <input
          type="text"
          name="title"
          placeholder="Sarlavha kiriting"
          value={formData.title}
          onChange={handleChange}
          className="form-control"
          required
        />

        <textarea
          name="content"
          placeholder="Matn kiriting"
          value={formData.content}
          onChange={handleChange}
          className="form-control"
          rows="10"
          required
        />

        <input
          type="text"
          name="note"
          placeholder="Izoh kiriting"
          value={formData.note}
          onChange={handleChange}
          className="form-control"
        />

        <button type="submit" className="btn btn-success">
          Saqlash
        </button>
      </form>

      <ToastContainer position="top-right" autoClose={3000} />

      {/* Style */}
      <style>{`
        .custom-select {
          padding: 10px 15px;
          border-radius: 12px;
          border: 2px solid #007bff;
          background: #f8f9fa;
          font-size: 16px;
          font-weight: 500;
          transition: all 0.3s ease;
          cursor: pointer;
        }
        .custom-select:hover {
          border-color: #0056b3;
          background: #e9f3ff;
        }
        .custom-select:focus {
          outline: none;
          border-color: #28a745;
          box-shadow: 0 0 8px rgba(40, 167, 69, 0.5);
        }
      `}</style>
    </div>
  );
};

export default Matemaikaupdate;

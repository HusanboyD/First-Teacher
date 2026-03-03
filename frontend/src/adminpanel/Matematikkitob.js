import React, { useState } from "react";
import SummaryApi from "../common/index";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Matematikkitob = () => {
  const [formData, setFormData] = useState({
    bosqich: "boshlangich",
    title: "",
    content: "",
    note: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      bosqich: formData.bosqich,
      title: formData.title,
      content: formData.content,
      note: formData.note,
    };

    try {
      const res = await fetch(SummaryApi.matematikaKitob.url, {
        method: SummaryApi.matematikaKitob.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        toast.success("✅ Ma'lumot yuborildi");
        setFormData({ bosqich: "boshlangich", title: "", content: "", note: "" });
      } else {
        toast.error("❌ Xatolik yuz berdi");
      }
    } catch (error) {
      console.error(error);
      toast.error("❌ Server bilan ulanishda muammo");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Matematika Kitob Qo‘shish</h2>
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

        <button type="submit" className="btn btn-primary">
          Saqlash
        </button>
      </form>

      <ToastContainer position="top-right" autoClose={3000} />

      <style jsx>{`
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

export default Matematikkitob;

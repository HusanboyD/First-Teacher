import React, { useEffect, useState } from "react";
import axios from "axios";
import SummaryApi from "../../common";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import confirmToast from "../Sorov";

const Tadbirlardelete = () => {
  const [tadbirlar, setTadbirlar] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Tadbirlarni olish
  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios({
          url: SummaryApi.tadbirlarget.url,
          method: SummaryApi.tadbirlarget.method,
        });

        if (!data.data || data.data.length === 0) {
          toast.warning("⚠️ Tadbirlar topilmadi!");
          return;
        }

        setTadbirlar(data.data);
        setSelectedId(data.data[0]._id);
      } catch (err) {
        console.error(err);
        toast.error("❌ Ma’lumotlarni olishda xatolik.");
      }
    };

    fetchData();
  }, []);

  // Delete funksiyasi
  const handleDelete = () => {
    if (!selectedId) {
      toast.warning("⚠️ Tadbir tanlanmagan!");
      return;
    }

    confirmToast("Ushbu tadbirni o‘chirmoqchimisiz?", async () => {
      setSubmitting(true);
      try {
        await axios({
          url: `${SummaryApi.Tadbirlardelete.url}/${selectedId}`,
          method: SummaryApi.Tadbirlardelete.method,
        });

        toast.success("✅ Tadbir muvaffaqiyatli o‘chirildi!");

        setTadbirlar((prev) => prev.filter((t) => t._id !== selectedId));
        setSelectedId((prev) =>
          tadbirlar.length > 1 ? tadbirlar.find((t) => t._id !== prev)?._id : ""
        );
      } catch (err) {
        console.error(err);
        toast.error("❌ Server bilan aloqa bo‘lmadi.");
      } finally {
        setSubmitting(false);
      }
    });
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <ToastContainer position="top-right" />
      <div className="card shadow-lg" style={{ maxWidth: 520, width: "100%" }}>
        <div className="card-body p-4">
          <h3 className="card-title text-center mb-3">Tadbirni o‘chirish</h3>

          {/* Dropdown */}
          <div className="mb-3">
            <label className="form-label">Tadbirni tanlang</label>
            <select
              className="form-select"
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              disabled={submitting || tadbirlar.length === 0}
            >
              {tadbirlar.map((t) => (
                <option key={t._id} value={t._id}>
                  {t.title}
                </option>
              ))}
            </select>
          </div>

          <div className="d-grid">
            <button
              className="btn btn-danger"
              onClick={handleDelete}
              disabled={submitting || !selectedId}
            >
              {submitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  O‘chirilmoqda...
                </>
              ) : (
                "O‘chirish"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tadbirlardelete;

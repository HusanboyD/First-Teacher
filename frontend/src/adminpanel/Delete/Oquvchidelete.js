import React, { useEffect, useState } from "react";
import axios from "axios";
import SummaryApi from "../../common/index";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import confirmToast from "../Sorov";

const Oquvchidelete = () => {
  const [oquvchilar, setOquvchilar] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // O‘quvchilarni olish
  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios({
          url: SummaryApi.oquvchiGet.url,
          method: SummaryApi.oquvchiGet.method,
        });

        if (!data.data || data.data.length === 0) {
          toast.warning("⚠️ O‘quvchilar topilmadi!");
          return;
        }

        setOquvchilar(data.data);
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
      toast.warning("⚠️ O‘quvchi tanlanmagan!");
      return;
    }

    confirmToast("Ushbu o‘quvchini o‘chirmoqchimisiz?", async () => {
      setSubmitting(true);
      try {
        await axios({
          url: `${SummaryApi.Oquvchidelete.url}/${selectedId}`,
          method: SummaryApi.Oquvchidelete.method,
        });

        toast.success("✅ O‘quvchi muvaffaqiyatli o‘chirildi!");

        setOquvchilar((prev) => prev.filter((o) => o._id !== selectedId));
        setSelectedId((prev) =>
          oquvchilar.length > 1 ? oquvchilar.find((o) => o._id !== prev)?._id : ""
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
          <h3 className="card-title text-center mb-3">O‘quvchini o‘chirish</h3>

          {/* Dropdown */}
          <div className="mb-3">
            <label className="form-label">O‘quvchini tanlang</label>
         <select
  className="form-select"
  value={selectedId}
  onChange={(e) => setSelectedId(e.target.value)}
  disabled={submitting || oquvchilar.length === 0}
>
  {oquvchilar.map((o) => (
    <option key={o._id} value={o._id}>
      {o.id} {/* faqat o‘qituvchi kiritgan id ko‘rsatiladi */}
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

export default Oquvchidelete;

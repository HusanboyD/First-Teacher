import React, { useEffect, useState } from "react";
import axios from "axios";
import SummaryApi from "../../common/index"; // API config

const OquvchilarUpdate = () => {
  const [oquvchilar, setOquvchilar] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [formData, setFormData] = useState({
    gender: "girl",
    singleImage: null,
  });
  const [preview, setPreview] = useState(null);
  const [removedImage, setRemovedImage] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [alert, setAlert] = useState(null);

  // Barcha o'quvchilarni olish
  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios({
          url: SummaryApi.oquvchiGet.url,
          method: SummaryApi.oquvchiGet.method,
        });
        if (!data.data || data.data.length === 0) {
          setAlert({ type: "danger", msg: "O‘quvchilar topilmadi" });
          return;
        }
        setOquvchilar(data.data);
        setSelectedId(data.data[0]._id);
      } catch (err) {
        console.error(err);
        setAlert({ type: "danger", msg: "Ma’lumotlarni olishda xatolik." });
      }
    };
    fetchData();
  }, []);

  // selectedId o'zgarganda formani to'ldirish
  useEffect(() => {
    if (!selectedId) return;
    const found = oquvchilar.find((o) => o._id === selectedId);
    if (!found) return;

    setFormData({
      gender: found.gender || "girl",
      singleImage: null,
    });
    setPreview(found.singleImage || null);
    setRemovedImage(false);
    setAlert(null);
  }, [selectedId, oquvchilar]);

  const handleChange = (e) => {
    const { name, type, value, files } = e.target;
    if (type === "file") {
      const file = files[0];
      setFormData((p) => ({ ...p, singleImage: file }));
      if (file) {
        setPreview(URL.createObjectURL(file));
        setRemovedImage(true); // yangi rasm tanlangan, eski rasm o'chiriladi
      }
    } else {
      setFormData((p) => ({ ...p, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);

    if (!selectedId) {
      setAlert({ type: "danger", msg: "O‘quvchi tanlanmagan!" });
      return;
    }

    setSubmitting(true);

    try {
      const fd = new FormData();
      fd.append("gender", formData.gender);

      // Agar yangi rasm tanlangan bo‘lsa
      if (formData.singleImage) {
        fd.append("singleImage", formData.singleImage);
      }

      // Agar eski rasm o'chirilgan bo'lsa, serverga yuboramiz
      if (removedImage) {
        fd.append("removedImage", true);
      }

      await axios({
        url: `${SummaryApi.Oquvchiput.url}/${selectedId}`, // PUT endpoint + ID
        method: SummaryApi.Oquvchiput.method,
        data: fd,
        headers: { "Content-Type": "multipart/form-data" },
      });

      setAlert({ type: "success", msg: "O‘quvchi muvaffaqiyatli yangilandi!" });
      setRemovedImage(false);
    } catch (err) {
      console.error(err);
      setAlert({ type: "danger", msg: "Server bilan aloqa bo‘lmadi." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow-lg" style={{ maxWidth: 520, width: "100%" }}>
        <div className="card-body p-4">
          <h3 className="card-title text-center mb-3">O‘quvchi yangilash</h3>

          {alert && (
            <div className={`alert alert-${alert.type} alert-dismissible`}>
              {alert.msg}
              <button type="button" className="btn-close" onClick={() => setAlert(null)}></button>
            </div>
          )}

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
                  {o.id || o._id}
                </option>
              ))}
            </select>
          </div>

          {/* Preview */}
          <div className="d-flex justify-content-center mb-3">
            {preview ? (
              <img
                src={preview}
                alt="preview"
                className="rounded"
                style={{ width: 120, height: 120, objectFit: "cover" }}
              />
            ) : (
              <div
                className="d-flex align-items-center justify-content-center bg-light rounded"
                style={{ width: 120, height: 120, border: "1px dashed #ccc" }}
              >
                Preview
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} encType="multipart/form-data">
            {/* Fayl */}
            <div className="mb-3">
              <label className="form-label">Rasm fayl</label>
              <input
                type="file"
                name="singleImage"
                accept="image/*"
                onChange={handleChange}
                className="form-control"
                disabled={submitting}
              />
            </div>

            {/* Gender */}
            <div className="mb-3">
              <label className="form-label d-block">Gender</label>
              <div className="form-check form-check-inline">
                <input
                  className="form-check-input"
                  type="radio"
                  name="gender"
                  value="girl"
                  checked={formData.gender === "girl"}
                  onChange={handleChange}
                  disabled={submitting}
                />
                <label className="form-check-label">Qiz bola</label>
              </div>
              <div className="form-check form-check-inline">
                <input
                  className="form-check-input"
                  type="radio"
                  name="gender"
                  value="boy"
                  checked={formData.gender === "boy"}
                  onChange={handleChange}
                  disabled={submitting}
                />
                <label className="form-check-label">O‘g‘il bola</label>
              </div>
            </div>

            <div className="d-grid">
              <button className="btn btn-warning" type="submit" disabled={submitting}>
                {submitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Yangilanmoqda...
                  </>
                ) : (
                  "Yangilash"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default OquvchilarUpdate;

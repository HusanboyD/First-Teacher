// OquvchilarAdmin.jsx
import React, { useState } from "react";
import axios from "axios";
import SummaryApi from "../common/index"; // siz bergan API config

const OquvchilarAdmin = () => {
  const [formData, setFormData] = useState({
    id: "",
    gender: "girl",
    singleImage: null,
  });
  const [preview, setPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [alert, setAlert] = useState(null);

  const handleChange = (e) => {
    const { name, type, value, files } = e.target;
    if (type === "file") {
      const file = files[0];
      setFormData((p) => ({ ...p, singleImage: file }));
      setPreview(file ? URL.createObjectURL(file) : null);
    } else {
      setFormData((p) => ({ ...p, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);

    if (!formData.id.trim() || !formData.singleImage) {
      setAlert({ type: "danger", msg: "ID va rasm faylini kiriting." });
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("id", formData.id);
      fd.append("gender", formData.gender);
      fd.append("medals", JSON.stringify([]));
      fd.append("singleImage", formData.singleImage);

      await axios({
        url: SummaryApi.Oqishuvchilarpost.url, 
        method: SummaryApi.Oqishuvchilarpost.method,
        data: fd,
        headers: { "Content-Type": "multipart/form-data" },
      });

      setAlert({ type: "success", msg: "O‘quvchi muvaffaqiyatli qo‘shildi!" });
      setFormData({ id: "", gender: "girl", singleImage: null });
      setPreview(null);
    } catch (err) {
      console.error(err);
      setAlert({ type: "danger", msg: "Xatolik yuz berdi — server bilan aloqa bo‘lmadi." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow-lg" style={{ maxWidth: 520, width: "100%" }}>
        <div className="card-body p-4">
          <h3 className="card-title text-center mb-3">O‘quvchi qo‘shish</h3>

          {/* alert */}
          {alert && (
            <div className={`alert alert-${alert.type} alert-dismissible`}>
              {alert.msg}
              <button
                type="button"
                className="btn-close"
                onClick={() => setAlert(null)}
              ></button>
            </div>
          )}

          {/* preview */}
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
            {/* ID */}
            <div className="mb-3">
              <label className="form-label">ID</label>
              <input
                type="text"
                name="id"
                value={formData.id}
                onChange={handleChange}
                className="form-control"
                placeholder="Masalan: 523lp"
                required
                disabled={submitting}
              />
            </div>

            {/* Fayl */}
            <div className="mb-3">
              <label className="form-label">Rasm fayl</label>
              <input
                type="file"
                name="singleImage"
                accept="image/*"
                onChange={handleChange}
                className="form-control"
                required
                disabled={submitting}
              />
            </div>

            {/* Gender (radio) */}
            <div className="mb-3">
              <label className="form-label d-block">Gender</label>
              <div className="form-check form-check-inline">
                <input
                  className="form-check-input"
                  type="radio"
                  name="gender"
                  id="girlRadio"
                  value="girl"
                  checked={formData.gender === "girl"}
                  onChange={handleChange}
                  disabled={submitting}
                />
                <label className="form-check-label" htmlFor="girlRadio">
                  Qiz bola
                </label>
              </div>
              <div className="form-check form-check-inline">
                <input
                  className="form-check-input"
                  type="radio"
                  name="gender"
                  id="boyRadio"
                  value="boy"
                  checked={formData.gender === "boy"}
                  onChange={handleChange}
                  disabled={submitting}
                />
                <label className="form-check-label" htmlFor="boyRadio">
                  O‘g‘il bola
                </label>
              </div>
            </div>

            <div className="d-grid">
              <button className="btn btn-primary" type="submit" disabled={submitting}>
                {submitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Saqlanmoqda...
                  </>
                ) : (
                  "Qo‘shish"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default OquvchilarAdmin;

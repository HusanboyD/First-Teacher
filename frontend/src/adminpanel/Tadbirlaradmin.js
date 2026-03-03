// Tadbirlaradmin.jsx
import React, { useState } from "react";
import axios from "axios";
import SummaryApi from "../common/index"; // API config

const Tadbirlaradmin = () => {
  const [formData, setFormData] = useState({
    title: "",
    text: "",
    moreText: "",
    bgColor: "#000000",
    multipleImages: [],   // ✅ images -> multipleImages
    video: [],
    videoText: "",
  });

  const [previews, setPreviews] = useState({ multipleImages: [], video: [] });
  const [submitting, setSubmitting] = useState(false);
  const [alert, setAlert] = useState(null);

  // inputlarni boshqarish
const handleChange = (e) => {
  const { name, value, type, files } = e.target;

  if (type === "file") {
    const fileList = Array.from(files);

    // Eski fayllarni saqlab, yangi fayllarni qo‘shamiz
    setFormData((p) => ({ ...p, [name]: [...p[name], ...fileList] }));

    if (name === "multipleImages") {
      const imgUrls = fileList.map((file) => URL.createObjectURL(file));
      setPreviews((p) => ({ ...p, multipleImages: [...p.multipleImages, ...imgUrls] }));
    }

    if (name === "video") {
      const vidUrls = fileList.map((file) => URL.createObjectURL(file));
      setPreviews((p) => ({ ...p, video: [...p.video, ...vidUrls] }));
    }
  } else {
    setFormData((p) => ({ ...p, [name]: value }));
  }
};


  // form yuborish
  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);

    if (!formData.title.trim()) {
      setAlert({ type: "danger", msg: "Title kiritilishi shart!" });
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("title", formData.title);
      fd.append("text", formData.text);
      fd.append("moreText", formData.moreText);
      fd.append("bgColor", formData.bgColor);
      fd.append("videoText", formData.videoText);

      formData.multipleImages.forEach((img) => fd.append("multipleImages", img)); // ✅
      formData.video.forEach((vid) => fd.append("video", vid));

      await axios({
        url: SummaryApi.Tadbirlarpost.url,
        method: SummaryApi.Tadbirlarpost.method,
        data: fd,
        headers: { "Content-Type": "multipart/form-data" },
      });

      setAlert({ type: "success", msg: "Tadbir muvaffaqiyatli qo‘shildi!" });
      setFormData({
        title: "",
        text: "",
        moreText: "",
        bgColor: "#000000",
        multipleImages: [],   // ✅ reset
        video: [],
        videoText: "",
      });
      setPreviews({ multipleImages: [], video: [] });
    } catch (err) {
      console.error(err);
      setAlert({
        type: "danger",
        msg: "Xatolik yuz berdi — server bilan aloqa bo‘lmadi.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="card shadow-lg">
        <div className="card-body p-4">
          <h3 className="card-title mb-3 text-center">Tadbir qo‘shish</h3>

          {alert && (
            <div className={`alert alert-${alert.type}`} role="alert">
              {alert.msg}
            </div>
          )}

          <form onSubmit={handleSubmit} encType="multipart/form-data">
            {/* Title */}
            <div className="mb-3">
              <label className="form-label">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="form-control"
                required
                disabled={submitting}
              />
            </div>

            {/* Text */}
            <div className="mb-3">
              <label className="form-label">Text</label>
              <input
                type="text"
                name="text"
                value={formData.text}
                onChange={handleChange}
                className="form-control"
                disabled={submitting}
              />
            </div>

            {/* MoreText */}
            <div className="mb-3">
              <label className="form-label">More Text</label>
              <textarea
                name="moreText"
                value={formData.moreText}
                onChange={handleChange}
                className="form-control"
                rows="4"
                disabled={submitting}
              />
            </div>

            {/* bgColor */}
            <div className="mb-3">
              <label className="form-label">Fon rangi</label>
              <div className="d-flex align-items-center gap-3">
                <input
                  type="color"
                  name="bgColor"
                  value={formData.bgColor}
                  onChange={handleChange}
                  className="form-control form-control-color"
                  title="Rang tanlang"
                  disabled={submitting}
                />
                <div
                  className="rounded border"
                  style={{
                    width: 40,
                    height: 40,
                    backgroundColor: formData.bgColor,
                  }}
                ></div>
                <span className="text-muted">{formData.bgColor}</span>
              </div>
            </div>

            {/* Multiple Images */}
            <div className="mb-3">
              <label className="form-label">Rasmlar (bir nechta)</label>
              <input
                type="file"
                name="multipleImages"   // ✅
                accept="image/*"
                multiple
                onChange={handleChange}
                className="form-control"
                disabled={submitting}
              />
              <div className="d-flex flex-wrap gap-2 mt-2">
                {previews.multipleImages.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt={`preview-${idx}`}
                    className="rounded"
                    style={{ width: 100, height: 100, objectFit: "cover" }}
                  />
                ))}
              </div>
            </div>

            {/* Videos */}
            <div className="mb-3">
              <label className="form-label">Videolar (bir nechta)</label>
              <input
                type="file"
                name="video"
                accept="video/*"
                multiple
                onChange={handleChange}
                className="form-control"
                disabled={submitting}
              />
              <div className="d-flex flex-wrap gap-2 mt-2">
                {previews.video.map((src, idx) => (
                  <video
                    key={idx}
                    src={src}
                    controls
                    className="rounded"
                    style={{ width: 150, height: 100, objectFit: "cover" }}
                  />
                ))}
              </div>
            </div>

            {/* Video Text */}
            <div className="mb-3">
              <label className="form-label">Video matni</label>
              <input
                type="text"
                name="videoText"
                value={formData.videoText}
                onChange={handleChange}
                className="form-control"
                disabled={submitting}
              />
            </div>

            <div className="d-grid">
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? "Saqlanmoqda..." : "Qo‘shish"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Tadbirlaradmin;

import React, { useEffect, useState } from "react";
import axios from "axios";
import SummaryApi from "../../common";

const Tadbirlarupdate = () => {
  const [tadbirlar, setTadbirlar] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    text: "",
    moreText: "",
    bgColor: "#000000",
    multipleImages: [],
    video: [],
    videoText: "",
  });
  const [previews, setPreviews] = useState({ multipleImages: [], video: [] });
  const [removedImages, setRemovedImages] = useState([]);
  const [removedVideos, setRemovedVideos] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [alert, setAlert] = useState(null);

  // Tadbirlarni olish
  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await axios({
          url: SummaryApi.tadbirlarget.url,
          method: SummaryApi.tadbirlarget.method,
        });
        if (!data.data || data.data.length === 0) {
          setAlert({ type: "danger", msg: "Tadbirlar topilmadi" });
          return;
        }
        setTadbirlar(data.data);
        setSelectedId(data.data[0]._id);
      } catch (err) {
        console.error(err);
        setAlert({ type: "danger", msg: "Ma’lumotlarni olishda xatolik." });
      }
    };
    fetchData();
  }, []);

  // Selected tadbir o‘zgarganda formani to‘ldirish
  useEffect(() => {
    if (!selectedId) return;
    const found = tadbirlar.find((t) => t._id === selectedId);
    if (!found) return;

    setFormData({
      title: found.title || "",
      text: found.text || "",
      moreText: found.moreText || "",
      bgColor: found.bgColor || "#000000",
      multipleImages: [],
      video: [],
      videoText: found.videoText || "",
    });

    setPreviews({
      multipleImages: found.multipleImages || [],
      video: found.videos || [],
    });

    setRemovedImages([]);
    setRemovedVideos([]);
  }, [selectedId, tadbirlar]);

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      const fileList = Array.from(files);
      setFormData((p) => ({ ...p, [name]: [...p[name], ...fileList] }));

      if (name === "multipleImages") {
        setPreviews((p) => ({
          ...p,
          multipleImages: [...p.multipleImages, ...fileList.map((f) => URL.createObjectURL(f))],
        }));
      }
      if (name === "video") {
        setPreviews((p) => ({
          ...p,
          video: [...p.video, ...fileList.map((f) => URL.createObjectURL(f))],
        }));
      }
    } else {
      setFormData((p) => ({ ...p, [name]: value }));
    }
  };

  // Rasmni o'chirish
  const handleRemoveImage = (url) => {
    setPreviews((p) => ({ ...p, multipleImages: p.multipleImages.filter((img) => img !== url) }));
    setFormData((p) => ({ ...p, multipleImages: p.multipleImages.filter((img) => img !== url) }));
    setRemovedImages((prev) => [...prev, url]);
  };

  // Videoni o'chirish
  const handleRemoveVideo = (url) => {
    setPreviews((p) => ({ ...p, video: p.video.filter((v) => v !== url) }));
    setFormData((p) => ({ ...p, video: p.video.filter((v) => v !== url) }));
    setRemovedVideos((prev) => [...prev, url]);
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);
    if (!selectedId) return setAlert({ type: "danger", msg: "Tadbir tanlanmagan!" });
    if (!formData.title.trim()) return setAlert({ type: "danger", msg: "Title kiritilishi shart!" });

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("title", formData.title);
      fd.append("text", formData.text);
      fd.append("moreText", formData.moreText);
      fd.append("bgColor", formData.bgColor);
      fd.append("videoText", formData.videoText);

      formData.multipleImages.forEach((img) => fd.append("multipleImages", img));
      formData.video.forEach((vid) => fd.append("video", vid));

      fd.append("removedImages", JSON.stringify(removedImages));
      fd.append("removedVideos", JSON.stringify(removedVideos));

      await axios({
        url: `${SummaryApi.Tadbirlarput.url}/${selectedId}`,
        method: SummaryApi.Tadbirlarput.method,
        data: fd,
        headers: { "Content-Type": "multipart/form-data" },
      });

      setAlert({ type: "success", msg: "Tadbir muvaffaqiyatli yangilandi!" });
    } catch (err) {
      console.error(err);
      setAlert({ type: "danger", msg: "Server bilan aloqa bo‘lmadi" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="card shadow-lg">
        <div className="card-body p-4">
          <h3 className="card-title mb-3 text-center">Tadbirni yangilash</h3>

          {alert && <div className={`alert alert-${alert.type}`}>{alert.msg}</div>}

          {/* Dropdown */}
          <div className="mb-4">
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

          <form onSubmit={handleSubmit} encType="multipart/form-data">
            {/* Title */}
            <div className="mb-3">
              <label className="form-label">Title</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} className="form-control" disabled={submitting} />
            </div>

            {/* Text */}
            <div className="mb-3">
              <label className="form-label">Text</label>
              <input type="text" name="text" value={formData.text} onChange={handleChange} className="form-control" disabled={submitting} />
            </div>

            {/* More Text */}
            <div className="mb-3">
              <label className="form-label">More Text</label>
              <textarea name="moreText" value={formData.moreText} onChange={handleChange} className="form-control" rows="4" disabled={submitting}></textarea>
            </div>

            {/* bgColor */}
            <div className="mb-3">
              <label className="form-label">Fon rangi</label>
              <input type="color" name="bgColor" value={formData.bgColor} onChange={handleChange} className="form-control form-control-color" disabled={submitting} />
            </div>

            {/* Multiple Images */}
            <div className="mb-3">
              <label className="form-label">Rasmlar (bir nechta)</label>
              <input type="file" name="multipleImages" accept="image/*" multiple onChange={handleChange} className="form-control" disabled={submitting} />
              <div className="d-flex flex-wrap gap-2 mt-2">
                {previews.multipleImages.map((src, idx) => (
                  <div key={idx} className="position-relative">
                    <img src={src} alt={`preview-${idx}`} className="rounded" style={{ width: 100, height: 100, objectFit: "cover" }} />
                    <button type="button" className="btn btn-sm btn-danger position-absolute top-0 end-0" onClick={() => handleRemoveImage(src)}>×</button>
                  </div>
                ))}
              </div>
            </div>

            {/* Videos */}
            <div className="mb-3">
              <label className="form-label">Videolar (bir nechta)</label>
              <input type="file" name="video" accept="video/*" multiple onChange={handleChange} className="form-control" disabled={submitting} />
              <div className="d-flex flex-wrap gap-2 mt-2">
                {previews.video.map((src, idx) => (
                  <div key={idx} className="position-relative">
                    <video src={src} controls className="rounded" style={{ width: 150, height: 100, objectFit: "cover" }} />
                    <button type="button" className="btn btn-sm btn-danger position-absolute top-0 end-0" onClick={() => handleRemoveVideo(src)}>×</button>
                  </div>
                ))}
              </div>
            </div>

            {/* Video Text */}
            <div className="mb-3">
              <label className="form-label">Video matni</label>
              <input type="text" name="videoText" value={formData.videoText} onChange={handleChange} className="form-control" disabled={submitting} />
            </div>

            <div className="d-grid">
              <button type="submit" className="btn btn-warning" disabled={submitting}>{submitting ? "Yangilanmoqda..." : "Yangilash"}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Tadbirlarupdate;

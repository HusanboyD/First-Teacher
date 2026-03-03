const Tadbirlar = require("../../models/Tadbirlarmodel");
const { S3Client, PutObjectCommand, DeleteObjectCommand } = require("@aws-sdk/client-s3");
const { v4: uuidv4 } = require("uuid");
const path = require("path");

// S3Client konfiguratsiyasi
const s3 = new S3Client({
  endpoint: process.env.R2_ENDPOINT,
  region: "auto",
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY,
    secretAccessKey: process.env.R2_SECRET_KEY,
  },
});

const Tadbirlarput = async (req, res) => {
  try {
    const { id } = req.params;
    let {
      title,
      text,
      moreText,
      bgColor,
      videoText,
      removedImages = "[]",
      removedVideos = "[]",
    } = req.body;

    // JSON parse qiling
    removedImages = typeof removedImages === "string" ? JSON.parse(removedImages) : removedImages;
    removedVideos = typeof removedVideos === "string" ? JSON.parse(removedVideos) : removedVideos;

    const tadbir = await Tadbirlar.findById(id);
    if (!tadbir) return res.status(404).json({ success: false, message: "Tadbir topilmadi" });

    // 🔹 1️⃣ Oldingi rasmlarni o'chirish
    for (let url of removedImages) {
      if (!url) continue;
      const key = url.split("/").pop();
      if (!key) continue;

      await s3.send(new DeleteObjectCommand({ Bucket: process.env.R2_BUCKET_NAME, Key: key }));
      tadbir.multipleImages = tadbir.multipleImages.filter((img) => img !== url);
    }

    // 🔹 2️⃣ Oldingi videolarni o'chirish
    for (let url of removedVideos) {
      if (!url) continue;
      const key = url.split("/").pop();
      if (!key) continue;

      await s3.send(new DeleteObjectCommand({ Bucket: process.env.R2_BUCKET_NAME, Key: key }));
      tadbir.videos = tadbir.videos.filter((vid) => vid !== url);
    }

    // 🔹 3️⃣ Yangi fayllarni yuklash
    if (req.files && req.files.length > 0) {
      for (let file of req.files) {
        const filename = uuidv4() + path.extname(file.originalname);
        const uploadParams = {
          Bucket: process.env.R2_BUCKET_NAME,
          Key: filename,
          Body: file.buffer,
          ContentType: file.mimetype,
          ACL: "public-read",
        };
        await s3.send(new PutObjectCommand(uploadParams));
        const fileUrl = `${process.env.R2_PUBLIC_URL}/${filename}`;

        if (file.fieldname === "multipleImages") tadbir.multipleImages.push(fileUrl);
        if (file.fieldname === "video") tadbir.videos.push(fileUrl);
      }
    }

    // 🔹 4️⃣ Matn maydonlarini yangilash
    tadbir.title = title || tadbir.title;
    tadbir.text = text || tadbir.text;
    tadbir.moreText = moreText || tadbir.moreText;
    tadbir.bgColor = bgColor || tadbir.bgColor;
    tadbir.videoText = videoText || tadbir.videoText;

    await tadbir.save();

    res.status(200).json({ success: true, message: "Tadbir muvaffaqiyatli yangilandi", data: tadbir });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server xatosi", error: err.message });
  }
};

module.exports = Tadbirlarput;

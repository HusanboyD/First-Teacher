// controllers/put/Oquvchiput.js
const Matem = require("../../models/Oquvchimodel");
const { S3Client, PutObjectCommand, DeleteObjectCommand } = require("@aws-sdk/client-s3");
const { v4: uuidv4 } = require("uuid");
const path = require("path");

// S3 konfiguratsiyasi
const s3 = new S3Client({
  endpoint: process.env.R2_ENDPOINT,
  region: "auto",
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY,
    secretAccessKey: process.env.R2_SECRET_KEY,
  },
});

const Oquvchiput = async (req, res) => {
  try {
    const { id } = req.params; // frontend dan :id keladi
    const { gender, removedImage } = req.body;

    const oquvchi = await Matem.findById(id);
    if (!oquvchi) return res.status(404).json({ success: false, message: "O‘quvchi topilmadi" });

    // --- 1️⃣ Agar yangi rasm tanlangan bo‘lsa ---
    if (req.file || req.files) {
      const file = req.file || (req.files && req.files[0]);
      if (file) {
        // --- 1a: eski rasmni o'chirish ---
        if (oquvchi.singleImage) {
          const key = oquvchi.singleImage.split("/").pop();
          await s3.send(new DeleteObjectCommand({ Bucket: process.env.R2_BUCKET_NAME, Key: key }));
        }

        // --- 1b: yangi rasmni yuklash ---
        const filename = uuidv4() + path.extname(file.originalname);
        const uploadParams = {
          Bucket: process.env.R2_BUCKET_NAME,
          Key: filename,
          Body: file.buffer,
          ContentType: file.mimetype,
          ACL: "public-read",
        };

        await s3.send(new PutObjectCommand(uploadParams));
        oquvchi.singleImage = `${process.env.R2_PUBLIC_URL}/${filename}`;
      }
    }

    // --- 2️⃣ Genderni yangilash ---
    if (gender) oquvchi.gender = gender;

    await oquvchi.save();

    res.status(200).json({ success: true, message: "O‘quvchi muvaffaqiyatli yangilandi", data: oquvchi });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server xatosi", error: err.message });
  }
};

module.exports = Oquvchiput;

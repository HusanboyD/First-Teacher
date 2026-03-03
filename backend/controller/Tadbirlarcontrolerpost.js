const path = require("path");
const { v4: uuidv4 } = require("uuid");
const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");
const Tadbir = require("../models/Tadbirlarmodel");

// Cloudflare R2 konfiguratsiyasi
const s3 = new S3Client({
  endpoint: process.env.R2_ENDPOINT,
  region: "auto",
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY,
    secretAccessKey: process.env.R2_SECRET_KEY,
  },
});

// Faylni R2'ga yuklash funksiyasi
const uploadToR2 = async (file) => {
  const filename = uuidv4() + path.extname(file.originalname);

  const uploadParams = {
    Bucket: process.env.R2_BUCKET_NAME,
    Key: filename,
    Body: file.buffer,
    ContentType: file.mimetype,
    ACL: "public-read",
  };

  await s3.send(new PutObjectCommand(uploadParams));
  return `${process.env.R2_PUBLIC_URL}/${filename}`;
};

const createTadbir = async (req, res) => {
  try {
    const files = req.files;

    // Rasm yuklash
    const imageFiles = files.multipleImages || [];
    const multipleImages = [];
    for (let file of imageFiles) {
      const uploadedImage = await uploadToR2(file);
      multipleImages.push(uploadedImage);
    }

    // Video yuklash
    const videoFiles = files.video || [];
    const videos = [];
    for (let file of videoFiles) {
      const uploadedVideo = await uploadToR2(file);
      videos.push(uploadedVideo);
    }

    const { title, text, moreText, bgColor, videoText } = req.body;

    const tadbir = new Tadbir({
      title,
      text,
      moreText,
      bgColor,
      multipleImages,
      videos,
      videoText,
    });

    await tadbir.save();

    res.status(201).json({
      success: true,
      message: "Tadbir muvaffaqiyatli qo‘shildi!",
      data: tadbir,
    });
  } catch (error) {
    console.error("❌ Tadbir qo‘shishda xatolik:", error);
    res.status(500).json({
      success: false,
      message: "Server xatosi",
      error: error.message,
    });
  }
};

module.exports =  createTadbir ;

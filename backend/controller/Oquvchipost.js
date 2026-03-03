const path = require('path');
const { v4: uuidv4 } = require('uuid');
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const AddContentAndSkillss = require('../models/Oquvchimodel');

// Cloudflare R2 konfiguratsiyasi
const s3 = new S3Client({
  endpoint: process.env.R2_ENDPOINT,
  region: 'auto',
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
    ACL: 'public-read',
  };

  await s3.send(new PutObjectCommand(uploadParams));
  return `${process.env.R2_PUBLIC_URL}/${filename}`;
};

const Oquvchipost = async (req, res) => {
  try {
    const files = req.files;

    // singleImage
    let singleImageUrl = null;
    if (files.singleImage && files.singleImage[0]) {
      singleImageUrl = await uploadToR2(files.singleImage[0]);
    }

    // multipleImages
    const multipleImagesFiles = files.multipleImages || [];
    const multipleImages = [];
    for (let file of multipleImagesFiles) {
      const uploadedImage = await uploadToR2(file);
      multipleImages.push(uploadedImage);
    }

    const { id, gender, medals } = req.body;

    const newContent = new AddContentAndSkillss({
      id,
      gender,
      singleImage: singleImageUrl,
      medallar: medals,
    });

    await newContent.save();

    res.status(201).json({
      success: true,
      message: 'Maʼlumotlar muvaffaqiyatli saqlandi!',
      data: newContent,
    });
  } catch (error) {
    console.error('Xatolik:', error);
    res.status(500).json({
      success: false,
      message: 'Serverda xatolik yuz berdi',
      error: error.message,
    });
  }
};


module.exports = Oquvchipost;

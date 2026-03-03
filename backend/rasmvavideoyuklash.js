const express = require('express');
const multer = require('multer');
const path = require('path');
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// S3Client konfiguratsiyasi
const s3 = new S3Client({
  endpoint: process.env.R2_ENDPOINT,
  region: 'auto', // Cloudflare R2 uchun
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY,
    secretAccessKey: process.env.R2_SECRET_KEY,
  },
});

// media upload route
module.exports = (db) => {
  router.post('/upload', upload.any(), async (req, res) => {
    try {
      const files = req.files;
      const paragraph = req.body.paragraph;

      if (!files || files.length === 0) {
        return res.status(400).json({ success: false, message: 'Hech qanday fayl yuklanmadi' });
      }

      const fileUrls = [];

      for (let file of files) {
        const filename = uuidv4() + path.extname(file.originalname);

        const uploadParams = {
          Bucket: process.env.R2_BUCKET_NAME,
          Key: filename,
          Body: file.buffer,
          ContentType: file.mimetype, // ContentType avtomatik ravishda file.mimetype dan olinadi
          ACL: 'public-read', // Agar kerak bo'lsa, umumiy kirish
        };

        // Faylni S3 ga yuklash
        await s3.send(new PutObjectCommand(uploadParams));

        const fileUrl = `${process.env.R2_PUBLIC_URL}/${filename}`;
        fileUrls.push(fileUrl);
      }

      // MongoDB ga yozish
      await db.collection('uploads').insertOne({
        fileUrls,
        paragraph,
        createdAt: new Date(),
      });

      res.json({ success: true, fileUrls });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Yuklashda xato yuz berdi' });
    }
  });

  return router;
};

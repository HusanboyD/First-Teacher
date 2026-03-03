const Tadbirlar = require("../../models/Tadbirlarmodel");
const { S3Client, DeleteObjectCommand } = require("@aws-sdk/client-s3");

// 🔹 Cloudflare R2 config
const s3 = new S3Client({
  endpoint: process.env.R2_ENDPOINT,
  region: "auto",
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY,
    secretAccessKey: process.env.R2_SECRET_KEY,
  },
});

// 🔹 R2’dan fayl o‘chirish helper
const deleteFromR2 = async (fileUrl) => {
  try {
    const key = fileUrl.split("/").pop();
    const command = new DeleteObjectCommand({
      Bucket: process.env.R2_BUCKET_NAME,
      Key: key,
    });
    await s3.send(command);
    console.log(`✅ R2’dan o‘chirildi: ${key}`);
  } catch (err) {
    console.error("❌ R2 delete error:", err.message);
  }
};

const TadbirlarDelete = async (req, res) => {
  try {
    const { id } = req.params;
    const tadbir = await Tadbirlar.findById(id);

    if (!tadbir) {
      return res.status(404).json({ msg: "❌ Tadbir topilmadi" });
    }

    // multipleImages
    if (tadbir.multipleImages?.length) {
      for (const img of tadbir.multipleImages) {
        await deleteFromR2(img);
      }
    }

    // videos
    if (tadbir.videos?.length) {
      for (const vid of tadbir.videos) {
        await deleteFromR2(vid);
      }
    }

    await Tadbirlar.findByIdAndDelete(id);

    res.json({ msg: "✅ Tadbir muvaffaqiyatli o‘chirildi!" });
  } catch (err) {
    console.error("❌ TadbirlarDelete error:", err);
    res.status(500).json({ msg: "Server xatosi" });
  }
};

module.exports = TadbirlarDelete;

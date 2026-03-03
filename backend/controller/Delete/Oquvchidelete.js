const Oquvchi = require("../../models/Oquvchimodel");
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

const OquvchiDelete = async (req, res) => {
  try {
    const { id } = req.params;
    const oquvchi = await Oquvchi.findById(id);

    if (!oquvchi) {
      return res.status(404).json({ msg: "❌ O‘quvchi topilmadi" });
    }

    if (oquvchi.singleImage) {
      await deleteFromR2(oquvchi.singleImage);
    }

    await Oquvchi.findByIdAndDelete(id);

    res.json({ msg: "✅ O‘quvchi muvaffaqiyatli o‘chirildi!" });
  } catch (err) {
    console.error("❌ OquvchiDelete error:", err);
    res.status(500).json({ msg: "Server xatosi" });
  }
};

module.exports = OquvchiDelete;

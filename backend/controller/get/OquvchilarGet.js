const Oquvchilarrasmlari = require("../../models/Oquvchimodel");

// 🔹 Barcha o‘quvchilarni olish (GET)
const getOquvchilar = async (req, res) => {
  try {
    const data = await Oquvchilarrasmlari.find().sort({ createdAt: -1 }); 
    res.status(200).json({
      success: true,
      message: "O‘quvchilar ro‘yxati muvaffaqiyatli olindi",
      data,
    });
  } catch (error) {
    console.error("❌ O‘quvchilarni olishda xatolik:", error);
    res.status(500).json({
      success: false,
      message: "Serverda xatolik yuz berdi",
      error: error.message,
    });
  }
};

module.exports = getOquvchilar;

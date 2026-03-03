const Tadbir = require("../../models/Tadbirlarmodel");

const getTadbirlar = async (req, res) => {
  try {
    // So‘nggi qo‘shilgan tadbirlarni oxiridan boshlab qaytarish
    const tadbirlar = await Tadbir.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tadbirlar.length,
      data: tadbirlar,
    });
  } catch (error) {
    console.error("❌ Tadbirlarni olishda xatolik:", error);
    res.status(500).json({
      success: false,
      message: "Server xatosi",
      error: error.message,
    });
  }
};

module.exports = getTadbirlar;

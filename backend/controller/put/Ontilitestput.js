const Onatili = require("../../models/Onatilittest");

const Onatilitestput = async (req, res) => {
  try {
    const { bosqich, savollar } = req.body;

    if (!bosqich || !savollar) {
      return res.status(400).json({
        success: false,
        message: "Bosqich va savollar talab qilinadi",
      });
    }

    // 🔹 Bosqich bo‘yicha testni yangilash
    const updatedTest = await Onatili.findOneAndUpdate(
      { bosqich },                     // qaysi bosqichni yangilash
      { savollar },                    // yangilangan savollar
      { new: true, runValidators: true } // yangilangan obyektni qaytarish
    );

    if (!updatedTest) {
      return res.status(404).json({
        success: false,
        message: "Test topilmadi",
      });
    }

    res.status(200).json({
      success: true,
      message: "Test muvaffaqiyatli yangilandi",
      data: updatedTest,
    });
  } catch (err) {
    console.error("Onatili testini yangilashda xatolik:", err);
    res.status(500).json({
      success: false,
      message: "Server xatosi",
    });
  }
};

module.exports = Onatilitestput;

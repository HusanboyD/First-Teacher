const Onatili = require("../../models/onatilimodel");

// PUT - kitob yangilash
const createOnatiliKitobPut = async (req, res) => {
  try {
    const { _id, bosqich, title, content, note } = req.body;

    if (!_id) {
      return res.status(400).json({ message: "❌ Yangilash uchun _id kerak" });
    }

    const updatedKitob = await Onatili.findByIdAndUpdate(
      _id,
      { bosqich, title, content, note },
      { new: true } // yangilangan hujjat qaytaradi
    );

    if (!updatedKitob) {
      return res.status(404).json({ message: "❌ Onatili Kitob topilmadi" });
    }

    res.status(200).json({
      message: "✅Onatili Kitob yangilandi",
      data: updatedKitob,
    });
  } catch (error) {
    console.error("❌ PUT xatosi:", error);
    res.status(500).json({ message: "❌ Server xatosi", error: error.message });
  }
};

module.exports = createOnatiliKitobPut;

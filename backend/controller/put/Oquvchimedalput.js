const Oquvchilarrasmlari = require("../../models/Oquvchimodel");

// PUT - medal qo‘shish
const Oquvchimedalput = async (req, res) => {
  try {
    const { id } = req.params; // URL dan ID
    const { medal } = req.body; // Body dan medal nomi

    if (!medal) {
      return res.status(400).json({ success: false, message: "Medal nomi kerak" });
    }

    // O‘quvchini topamiz
    const student = await Oquvchilarrasmlari.findOne({ id });
    if (!student) {
      return res.status(404).json({ success: false, message: "O‘quvchi topilmadi" });
    }

    // Agar medallar massiv emas bo‘lsa — massiv qilamiz
    if (!Array.isArray(student.medallar)) {
      student.medallar = [];
    }

    // Medalni qo‘shamiz
    student.medallar.push(medal);

    await student.save();

    res.json({
      success: true,
      message: "Medal qo‘shildi",
      data: student,
    });
  } catch (error) {
    console.error("❌ Medal qo‘shishda xato:", error);
    res.status(500).json({ success: false, message: "Server xatosi" });
  }
};

module.exports =  Oquvchimedalput ;

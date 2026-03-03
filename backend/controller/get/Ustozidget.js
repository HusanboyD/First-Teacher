// controller/get/Ustozidget.js
const Oquvchilarrasmlari = require("../../models/Oquvchimodel");

// Tavsiya: buning qiymatini process.env orqali oling (masalan process.env.ALLOWED_ADMIN_ID)
const ALLOWED_ADMIN_ID = "Ustozidkartasi";

const Ustozgetid = async (req, res) => {
  try {
    const { id } = req.query;

    // Agar id kelmasa ham umumiy javob qaytamiz (ma'lumot bermaslik uchun)
    if (!id) {
      return res.json({ success: false, message: "Bu xizmat xali ishga tushmadi" });
    }

    // Faqat ruxsat berilgan ID bo'lsa, bazada mavjudligini tekshiramiz.
    if (id !== ALLOWED_ADMIN_ID) {
      // Xakerlarga yordam bermaslik uchun umumiy javob
      return res.json({ success: false, message: "Bu xizmat xali ishga tushmadi" });
    }

    // Agar id mos kelsa — ham bazada borligini tekshirish
    const ustoz = await Oquvchilarrasmlari.findOne({ id: ALLOWED_ADMIN_ID });

    if (ustoz) {
      return res.json({ success: true, message: "OK" });
    } else {
      // Bazada ham topilmasa ham umumiy javob qaytamiz (oshkor qilmaslik uchun)
      return res.json({ success: false, message: "Bu xizmat xali ishga tushmadi" });
    }
  } catch (error) {
    console.error("Ustozgetid error:", error);
    // Server xatosi bo'lsa ham umumiy xabar, ammo status 500 ok — biz status 200 ham qoldirishimiz mumkin.
    return res.status(500).json({ success: false, message: "Bu xizmat xali ishga tushmadi" });
  }
};

module.exports = Ustozgetid;

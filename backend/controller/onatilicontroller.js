const onatili = require("../models/onatilimodel");

// Yangi kitob qo‘shish (POST)
const createonatiliKitob = async (req, res) => {
  try {
    const { bosqich, title, content, note } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title va content majburiy" });
    }

    const onatil = new onatili({
      bosqich,
      title,
      content,
      note,
    });

    await onatil.save();

    res.status(201).json({ message: "✅ Kitob qo‘shildi", data: onatil });
  } catch (error) {
    console.error("createOqishKitob error:", error);
    res.status(500).json({ message: "❌ Server xatosi" });
  }
};

module.exports =  createonatiliKitob ;

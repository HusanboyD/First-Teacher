const Matem = require("../models/matemmodel"); // Modelni katta harf bilan nomlash

// Yangi kitob qo‘shish (POST)
const creatematemKitob = async (req, res) => {
  try {
    const { bosqich, title, content, note } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title va content majburiy" });
    }

    const newMatem = new Matem({
      bosqich,
      title,
      content,
      note,
    });

    await newMatem.save();

    res.status(201).json({ message: "✅ Kitob qo‘shildi", data: newMatem });
  } catch (error) {
    console.error("creatematemKitob error:", error);
    res.status(500).json({ message: "❌ Server xatosi" });
  }
};

module.exports = creatematemKitob;

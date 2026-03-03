const OqishKitob = require("../models/kitobmodels");

// Yangi kitob qo‘shish (POST)
const createOqishKitob = async (req, res) => {
  try {
    const { bosqich, title, content, note } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title va content majburiy" });
    }

    const newBook = new OqishKitob({
      bosqich,
      title,
      content,
      note,
    });

    await newBook.save();

    res.status(201).json({ message: "✅ Kitob qo‘shildi", data: newBook });
  } catch (error) {
    console.error("createOqishKitob error:", error);
    res.status(500).json({ message: "❌ Server xatosi" });
  }
};

module.exports =  createOqishKitob ;

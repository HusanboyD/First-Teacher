const oqishtestmodel = require("../models/oqishtestmodel");

// Yangi test qo‘shish
const createoqishtestmodel = async (req, res) => {
  try {
    const { bosqich, savollar } = req.body;

    if (!bosqich || !savollar || !savollar.length) {
      return res.status(400).json({ message: "Bosqich va savollar majburiy" });
    }

    const newTest = new oqishtestmodel({ bosqich, savollar });
    await newTest.save();

    res.status(201).json({ message: "✅ o'qish test qo‘shildi", data: newTest });
  } catch (error) {
    console.error("createOnatilitestTest error:", error);
    res.status(500).json({ message: "❌ Server xatosi" });
  }
};

module.exports = createoqishtestmodel;

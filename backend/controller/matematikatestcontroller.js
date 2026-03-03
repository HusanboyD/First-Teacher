const MatematikaTest = require("../models/Matematikamodel");

// Yangi test qo‘shish
const createMatematikaTest = async (req, res) => {
  try {
    const { bosqich, savollar } = req.body;

    if (!bosqich || !savollar || !savollar.length) {
      return res.status(400).json({ message: "Bosqich va savollar majburiy" });
    }

    const newTest = new MatematikaTest({ bosqich, savollar });
    await newTest.save();

    res.status(201).json({ message: "✅ Matematik test qo‘shildi", data: newTest });
  } catch (error) {
    console.error("createMatematikaTest error:", error);
    res.status(500).json({ message: "❌ Server xatosi" });
  }
};

module.exports = createMatematikaTest;

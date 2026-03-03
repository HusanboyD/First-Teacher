const MatematikaTest = require("../../models/Matematikamodel");

const getAllMatematikaTests = async (req, res) => {
  try {
    const tests = await MatematikaTest.find();
    res.status(200).json({ success: true, data: tests });
  } catch (err) {
    console.error("Matematika testlarini olishda xatolik:", err);
    res.status(500).json({ success: false, message: "Server xatosi" });
  }
};

module.exports = getAllMatematikaTests;

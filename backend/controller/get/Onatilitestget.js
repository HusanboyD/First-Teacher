const OnatiliTest = require("../../models/Onatilittest");

const getAllOnatiliTests = async (req, res) => {
  try {
    const tests = await OnatiliTest.find();
    res.status(200).json({ success: true, data: tests });
  } catch (err) {
    console.error("Onatili testlarini olishda xatolik:", err);
    res.status(500).json({ success: false, message: "Server xatosi" });
  }
};

module.exports = getAllOnatiliTests;

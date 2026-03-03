const OqishTestget = require("../../models/oqishtestmodel");

const getAllOqishTests = async (req, res) => {
  try {
    const tests = await OqishTestget.find();
    res.status(200).json({ success: true, data: tests });
  } catch (err) {
    console.error("Oqish testlarini olishda xatolik:", err);
    res.status(500).json({ success: false, message: "Server xatosi" });
  }
};

module.exports = getAllOqishTests;

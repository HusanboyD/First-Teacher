const Oqish = require("../../models/kitobmodels"); // Modelni katta harf bilan nomlash

// Barcha O`qish kitoblarini olish (GET)
const getOqishKitoblar = async (req, res) => {
  try {
    const { bosqich } = req.query;
    let filter = {};
    if (bosqich) filter.bosqich = bosqich;

    const kitoblar = await Oqish.find(filter);

    const mappedKitoblar = kitoblar.map(item => {
      // bosqichni formatlash, frontend uchun O`qish qo'shish
      let id = `O\`qish${item.bosqich.replace(/([0-9]+)/, "-$1")}`;
      id = id.charAt(0).toUpperCase() + id.slice(1);

      return {
        _id: item._id,       // 👈 MongoDB id qo‘shildi
        id,                  
        bosqich: item.bosqich,
        title: item.title,
        content: item.content,
        note: item.note,
        summary: item.summary || ""
      };
    });

    res.status(200).json({ message: "✅ O‘qish kitoblar olindi", data: mappedKitoblar });
  } catch (error) {
    console.error("getOqishKitoblar error:", error);
    res.status(500).json({ message: "❌ Server xatosi" });
  }
};

module.exports = getOqishKitoblar;

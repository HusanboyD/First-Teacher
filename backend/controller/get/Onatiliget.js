const Onatili = require("../../models/onatilimodel"); // Modelni katta harf bilan nomlash

// Barcha Ona tili kitoblarini olish (GET)
const getOnaTiliKitoblar = async (req, res) => {
  try {
    const { bosqich } = req.query;
    let filter = {};
    if (bosqich) filter.bosqich = bosqich;

    const kitoblar = await Onatili.find(filter);

    const mappedKitoblar = kitoblar.map(item => {
      let id = `Ona tili${item.bosqich.replace(/([0-9]+)/, "-$1")}`;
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

    res.status(200).json({ message: "✅ Ona tili kitoblar olindi", data: mappedKitoblar });
  } catch (error) {
    console.error("getOnaTiliKitoblar error:", error);
    res.status(500).json({ message: "❌ Server xatosi" });
  }
};

module.exports = getOnaTiliKitoblar;

const Matem = require("../../models/matemmodel"); // Modelni katta harf bilan nomlash

const getMatemKitoblar = async (req, res) => {
  try {
    const { bosqich } = req.query;
    let filter = {};
    if (bosqich) filter.bosqich = bosqich;

    const kitoblar = await Matem.find(filter);

    const mappedKitoblar = kitoblar.map(item => {
      let id = `Matematika${item.bosqich.replace(/([0-9]+)/, "-$1")}`;
      id = id.charAt(0).toUpperCase() + id.slice(1);

      return {
        _id: item._id,  // 👈 asosiy MongoDB id
        id,             // frontend uchun custom id (agar kerak bo‘lsa)
        bosqich: item.bosqich,
        title: item.title,
        content: item.content,
        note: item.note,
        summary: item.summary || ""
      };
    });

    res.status(200).json({ message: "✅ Kitoblar olindi", data: mappedKitoblar });
  } catch (error) {
    console.error("getMatemKitoblar error:", error);
    res.status(500).json({ message: "❌ Server xatosi" });
  }
};


module.exports = getMatemKitoblar;

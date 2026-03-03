const mongoose = require("mongoose");

const tadbirSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    text: { type: String, required: false },
    moreText: { type: String, required: false },
    bgColor: { type: String, default: "#000000" },

    multipleImages: [
      {
        type: String, // Rasm URL'lari
        required: false,
      },
    ],

    videos: [
      {
        type: String, // Video URL'lari
        required: false,
      },
    ],

    videoText: { type: String, required: false },
  },
  { timestamps: true }
);

const Tadbir = mongoose.model("Tadbir", tadbirSchema);

module.exports = Tadbir;

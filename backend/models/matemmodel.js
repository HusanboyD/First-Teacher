const mongoose = require("mongoose");

const matemKitobSchema = new mongoose.Schema(
  {
    bosqich: {
      type: String,
      required: true,
      enum: [
        "boshlangich",
        "orta1",
        "orta2",
        "orta3",
        "yuqori1",
        "yuqori2",
        "yuqori3",
        "yuqori4",
        "yuqori5",
      ],
      default: "boshlangich",
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      required: true,
    },
    note: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("matemhKitob", matemKitobSchema);

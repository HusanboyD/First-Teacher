const mongoose = require("mongoose");

const javobSchema = new mongoose.Schema({
  text: { type: String, required: true },
  correct: { type: Boolean, default: false },
});

const savolSchema = new mongoose.Schema({
  id: { type: String, required: true },
  savol: { type: String, required: true },
  javoblar: { type: [javobSchema], required: true },
});

const matematikaTestSchema = new mongoose.Schema({
  bosqich: { type: String, required: true }, // boshlangich, orta, yuqori
  savollar: { type: [savolSchema], required: true },
}, { timestamps: true });

module.exports = mongoose.model("MatematikaTest", matematikaTestSchema);

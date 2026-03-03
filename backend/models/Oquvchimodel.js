const mongoose = require("mongoose");

const picturesmodeles = new mongoose.Schema(
  {
       id: {
      type: String,
      required: true,
    
    },
     singleImage: 
    {
      type: String,
      required: false, // Bitta
    },
  
    gender: {
      type: String,
      required: true,
     
    },
    medallar: {
  type: [String], // array bo'ldi
  default: [],
}

    
  },
  { timestamps: true }
);
const Oquvchilarrasmlari = mongoose.model("o'quvchilar", picturesmodeles);

module.exports = Oquvchilarrasmlari;

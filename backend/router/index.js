const express = require("express");
const multer = require("multer");
const path = require('path');

// Multer config
const storage = multer.memoryStorage();
const upload = multer({ storage: multer.memoryStorage() });

// Bir nechta fieldlar bilan fayl qabul qilish:
const multipleUpload = upload.fields([
  { name: "singleImage", maxCount: 1 },
  { name: "video", maxCount: 10 },
  { name: "multipleImages", maxCount: 100 }, // ruxsat etilgan maksimal rasm soni
]);

const createOqishKitob  = require("../controller/oqishcontroller");
const createonatiliKitob  = require("../controller/onatilicontroller");
const creatematemKitob  = require("../controller/matematikacontrller");
const createMatematikaTest = require("../controller/matematikatestcontroller");
const createOnatilitest = require("../controller/Onatilitest");
const createOqishtest = require("../controller/oqishtestcontroller");
const Oquvchipost = require("../controller/Oquvchipost");
const Tadbirlarpost = require("../controller/Tadbirlarcontrolerpost");
// GET uchun
const creatematemKitobGet  = require("../controller/get/matematikaget");
const createOnatiligetGet  = require("../controller/get/Onatiliget");
const createoqishgetGet  = require("../controller/get/o'qishget");
const getAllMatematikaTests = require("../controller/get/MatematikeTest");
const getAllOnatiliTests = require("../controller/get/Onatilitestget");
const getAllOqishTests = require("../controller/get/oqishtestget");
const getTadbirlarGet = require("../controller/get/Tadbirlarget");
const getOquvchilar = require("../controller/get/OquvchilarGet");
// PUT
const creatematemKitobPut  = require("../controller/put/Matematikaput");
const createonaKitobPut  = require("../controller/put/Onatiliput");
const createoqishKitobPut  = require("../controller/put/oqishput");
const Matematikatestput  = require("../controller/put/Matematikatestput");
const Ontilitestput  = require("../controller/put/Ontilitestput");
const OqishtestPut  = require("../controller/put/Oqishtestout"); 
const Tadbirlarput  = require("../controller/put/Tadbirlarput");
const Oquvchiput = require("../controller/put/Oquvchiput"); // <-- yangi controller
const Oquvchimedalput = require("../controller/put/Oquvchimedalput"); // <-- yangi controller
const Ustozgetid = require("../controller/get/Ustozidget"); // <-- yangi controller

//Delete
const TadbirlarDelete  = require("../controller/Delete/TadbirlarDelete");
const OquvchiDelete = require("../controller/Delete/Oquvchidelete"); // <-- yangi controller

const router = express.Router();

// POST
router.post("/oqishKitob", createOqishKitob);
router.post("/OnaTiliKitob", createonatiliKitob );
router.post("/matematikaKitob", creatematemKitob );
router.post("/matematikaTest", createMatematikaTest);
router.post("/onatilikaTest", createOnatilitest);
router.post("/oqishTest", createOqishtest);
router.post("/oqishuvchilarpost", multipleUpload, Oquvchipost );
router.post("/Tadbirlarpost", multipleUpload, Tadbirlarpost );

// GET
router.get("/matematikaKitobget", creatematemKitobGet );
router.get("/OnaTiliKitobget", createOnatiligetGet  );
router.get("/oqishKitobget", createoqishgetGet  );
router.get("/matematiketestget", getAllMatematikaTests);
router.get("/onatilitestget", getAllOnatiliTests );
router.get("/oqishtestget", getAllOqishTests );
router.get("/tadbirlarget", getTadbirlarGet );
router.get("/oquvchiGet", getOquvchilar);
router.get("/ustozid", Ustozgetid);

// PUT
router.put("/matematiketestput", creatematemKitobPut );
router.put("/onatiliput", createonaKitobPut );
router.put("/oqishput", createoqishKitobPut );
router.put("/matematikatestupdate", Matematikatestput );
router.put("/ontilitestput", (req, res, next) => {
  console.log("✅ PUT /api/ontilitestput route chaqirildi");
  next();
}, Ontilitestput);
router.put("/oqishtestPut", OqishtestPut );
router.put("/tadbirlarput/:id", multipleUpload , Tadbirlarput);

// Yangi PUT route: o‘quvchini yangilash
router.put("/oquvchiput/:id", upload.single("singleImage"), Oquvchiput);
router.put("/oquvchimedalput/:id", Oquvchimedalput);
//Delete
router.delete("/tadbirlarDelete/:id", TadbirlarDelete);
router.delete("/oquvchidelete/:id", OquvchiDelete);
module.exports = router;

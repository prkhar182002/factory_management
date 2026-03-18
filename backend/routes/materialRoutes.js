const express = require("express");
const materialController = require("../controllers/materialController");

const router = express.Router();

router.post("/add", materialController.addMaterial);
router.get("/all", materialController.getAllMaterials);

module.exports = router;


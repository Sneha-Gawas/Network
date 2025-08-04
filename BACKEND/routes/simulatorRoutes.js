const express = require("express");
const router = express.Router();
const { simulateTraffic } = require("../controllers/simulatorController.js");

router.post("/api/simulate", simulateTraffic);

module.exports = router;

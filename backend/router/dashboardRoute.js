const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const checkPermission = require("../middleware/permissions");
const getDashboardStats
 = require("../controller/dashboardController");

router.get("/stats", getDashboardStats);

module.exports = router;
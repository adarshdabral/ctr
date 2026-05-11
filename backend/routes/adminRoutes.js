const express = require("express");
const { getAdminOverview } = require("../controllers/adminController");
const { protect, requireRole } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/overview", protect, requireRole("admin"), getAdminOverview);

module.exports = router;
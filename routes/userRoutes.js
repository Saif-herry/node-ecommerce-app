const express = require("express");
const protect = require("../middleware/authMiddleware.js");
const {
  getProfile,
  updateProfile,
} = require("../controllers/userController.js");
const upload = require("../middleware/uploadMiddleware.js");

const router = express.Router();

router.get("/profile", protect, getProfile);

router.put("/profile", protect, upload.single("image"), updateProfile);

module.exports = router;

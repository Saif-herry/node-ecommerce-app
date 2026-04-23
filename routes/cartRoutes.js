const express = require("express");
const protect = require("../middleware/authMiddleware.js");
const {
  addToCart,
  getCart,
  removeFromCart,
} = require("../controllers/cartController.js");
const router = express.Router();

router.post("/", protect, addToCart);
router.get("/", protect, getCart);
router.delete("/", protect, removeFromCart);

module.exports = router;

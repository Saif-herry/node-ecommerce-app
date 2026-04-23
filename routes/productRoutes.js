const express = require("express");
const {
  getAllProducts,
  getSingleProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController.js");
const protect = require("../middleware/authMiddleware.js");
const admin = require("../middleware/adminMiddleware.js");
const upload = require("../middleware/uploadMiddleware.js");
const router = express.Router();

//get all products
router.get("/", getAllProducts);

//get single product
router.get("/:id", getSingleProduct);

router.post(
  "/",
  protect,
  admin,
  upload.array("images", 5), // 👈 multiple images upload
  createProduct,
);
router.put("/:id", protect, admin, upload.array("images", 5), updateProduct);
router.delete("/:id", protect, admin, deleteProduct);

module.exports = router;

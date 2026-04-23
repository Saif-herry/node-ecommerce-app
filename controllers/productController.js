const Product = require("../models/product.js");
const deleteFromS3 = require("../utils/deleteFromS3.js");

//create admin
const createProduct = async (req, res) => {
  try {
    const { name, price } = req.body;

    if (!name || !price) {
      return res.status(400).json({ message: "Name and price are required" });
    }

    const images = (req.files || []).map((file) => file.location);

    const product = await Product.create({
      name,
      price,
      description: req.body.description,
      category: req.body.category,
      stock: req.body.stock,
      images,
      user: req.user._id,
    });

    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//get all products
const getAllProducts = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Math.min(Number(req.query.limit) || 10, 50);
    const keyword = req.query.keyword || "";
    const sort = req.query.sort || "-createdAt";

    const query = {};

    if (keyword) {
      query.name = { $regex: keyword, $options: "i" };
    }

    if (req.query.category) {
      query.category = req.query.category;
    }

    const products = await Product.find(query)
      .populate("user", "name email")
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();

    const total = await Product.countDocuments(query);

    res.json({
      total,
      page,
      pages: Math.ceil(total / limit),
      products,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//get single product

const getSingleProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate(
      "user",
      "name email",
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//update product

const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const { name, price, description, category, stock } = req.body;

    // 🔥 IMPORTANT: use S3 location now
    const uploadedImages = (req.files || []).map((file) => file.location);

    if (name !== undefined) product.name = name;
    if (price !== undefined) product.price = price;
    if (description !== undefined) product.description = description;
    if (category !== undefined) product.category = category;
    if (stock !== undefined) product.stock = stock;

    // 🔥 THIS IS THE PART YOU ASKED ABOUT
    if (uploadedImages.length > 0) {
      // delete old images from S3
      for (const img of product.images) {
        await deleteFromS3(img);
      }

      product.images = uploadedImages;
    }

    const updated = await product.save();

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//delete product
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // 🔥 delete all images from S3
    for (const img of product.images) {
      await deleteFromS3(img);
    }

    await product.deleteOne();

    res.json({ message: "Product and images deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
};

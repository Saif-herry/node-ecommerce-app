// controllers/cartController.js
const Cart = require("../models/Cart.js");
const Product = require("../models/product.js");

// ➕ Add to Cart
const addToCart = async (req, res) => {
  const { productId, quantity } = req.body;

  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ message: "Product not found" });

  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    cart = await Cart.create({ user: req.user._id, items: [] });
  }

  const existingItem = cart.items.find(
    (item) => item.product.toString() === productId,
  );

  if (existingItem) {
    if (existingItem.quantity + quantity > product.stock) {
      return res.status(400).json({ message: "Exceeds stock" });
    }
    existingItem.quantity += quantity;
  } else {
    if (quantity > product.stock) {
      return res.status(400).json({ message: "Not enough stock" });
    }

    cart.items.push({ product: productId, quantity });
  }

  await cart.save();
  res.json(cart);
};

// 📄 Get Cart (dynamic price)
const getCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate({
    path: "items.product",
    select: "name price images stock",
  });

  if (!cart) return res.json({ items: [], total: 0 });

  const total = cart.items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0,
  );

  res.json({
    ...cart.toObject(),
    total,
  });
};

// ❌ Remove item
const removeFromCart = async (req, res) => {
  const { productId } = req.body;

  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart) return res.status(404).json({ message: "Cart not found" });

  cart.items = cart.items.filter(
    (item) => item.product.toString() !== productId,
  );

  await cart.save();
  res.json(cart);
};

module.exports = { addToCart, getCart, removeFromCart };

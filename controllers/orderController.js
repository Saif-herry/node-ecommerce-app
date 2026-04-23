// controllers/orderController.js
const Order = require("../models/Order.js");
const Cart = require("../models/Cart.js");
const Product = require("../models/product.js");

// 🧾 Create Order
const createOrder = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart || cart.items.length === 0) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  const orderItems = [];

  for (const item of cart.items) {
    const product = await Product.findById(item.product);

    if (!product || product.stock < item.quantity) {
      return res.status(400).json({
        message: `Product ${product?.name || ""} unavailable`,
      });
    }

    orderItems.push({
      product: product._id,
      quantity: item.quantity,
      unitPrice: product.price, // 👈 latest price locked
    });

    // reduce stock
    product.stock -= item.quantity;
    await product.save();
  }

  const totalPrice = orderItems.reduce(
    (acc, item) => acc + item.unitPrice * item.quantity,
    0,
  );

  const order = await Order.create({
    user: req.user._id,
    orderItems,
    totalPrice,
  });

  // clear cart
  cart.items = [];
  await cart.save();

  res.status(201).json(order);
};

// 📄 Get My Orders
const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id })
    .populate({
      path: "orderItems.product",
      select: "name price images",
    })
    .sort("-createdAt"); // 👈 sort by created date in descending order
  res.json(orders);
};

module.exports = { createOrder, getMyOrders };

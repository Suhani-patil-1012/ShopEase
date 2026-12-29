const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

const Order = require("../models/Order");
const Product = require("../models/Product");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// ==========================================
// PLACE NEW ORDER - SECURE ORDER VALIDATION
// ==========================================

router.post("/", protect, async (req, res) => {
  const updatedProducts = [];

  try {
    const { items, paymentMethod, shippingAddress } = req.body;

    // Validate cart
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty.",
      });
    }

    // Validate payment method
    if (!["cod", "online"].includes(paymentMethod)) {
      return res.status(400).json({
        message: "Invalid payment method.",
      });
    }

    // Validate shipping information
    if (
      !shippingAddress ||
      typeof shippingAddress !== "object" ||
      !shippingAddress.name ||
      !shippingAddress.phone ||
      !shippingAddress.address ||
      !shippingAddress.city ||
      !shippingAddress.state ||
      !shippingAddress.pincode
    ) {
      return res.status(400).json({
        message: "Valid shipping information is required.",
      });
    }

    let subtotal = 0;
    const orderItems = [];

    // Validate products and deduct stock
    for (const item of items) {
      const quantity = Number(item.quantity);
      const productId = item.id;

      if (
        !productId ||
        !mongoose.isValidObjectId(productId) ||
        !Number.isInteger(quantity) ||
        quantity <= 0
      ) {
        throw new Error("Invalid product or quantity.");
      }

      const product = await Product.findOneAndUpdate(
        {
          _id: productId,
          stock: { $gte: quantity },
        },
        {
          $inc: { stock: -quantity },
        },
        { new: true }
      );

      if (!product) {
        throw new Error(
          `Insufficient stock or product unavailable: ${item.name || "Product"}`
        );
      }

      updatedProducts.push({
        productId: product._id,
        quantity,
      });

      // Calculate using actual database price
      subtotal += product.price * quantity;

      orderItems.push({
        id: product._id.toString(),
        name: product.name,
        image: product.image,
        price: product.price,
        quantity,
      });
    }

    // Calculate delivery charges
    const delivery = subtotal >= 1999 ? 0 : 99;
    const total = subtotal + delivery;

    // Create order
    const order = await Order.create({
      user: req.user.id,
      items: orderItems,
      total,
      paymentMethod,
      shippingAddress,
    });

    res.status(201).json(order);

  } catch (error) {

    // Restore stock if order creation fails
    for (const item of updatedProducts) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { stock: item.quantity },
      });
    }

    res.status(400).json({
      message: error.message || "Failed to place order.",
    });
  }
});


// ==========================================
// GET LOGGED-IN CUSTOMER'S ORDERS
// ==========================================

router.get("/my-orders", protect, async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.json(orders);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch orders.",
      error: error.message,
    });
  }
});


// ==========================================
// ADMIN: GET ALL ORDERS
// ==========================================

router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json(orders);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch all orders.",
      error: error.message,
    });
  }
});


// ==========================================
// ADMIN: UPDATE ORDER STATUS
// ==========================================

router.patch("/:id/status", protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid order status.",
      });
    }

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        message: "Invalid order ID.",
      });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({
        message: "Order not found.",
      });
    }

    res.json(order);

  } catch (error) {
    res.status(500).json({
      message: "Failed to update order status.",
      error: error.message,
    });
  }
});


module.exports = router;
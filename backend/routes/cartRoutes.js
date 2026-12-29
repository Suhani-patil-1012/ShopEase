const express = require("express");
const mongoose = require("mongoose");

const Cart = require("../models/Cart");
const Product = require("../models/Product");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// GET CUSTOMER CART
router.get("/", protect, async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id })
      .populate("items.product");

    if (!cart) {
      cart = await Cart.create({
        user: req.user.id,
        items: [],
      });
    }

    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: "Unable to fetch cart." });
  }
});

// ADD PRODUCT TO CART
router.post("/add", protect, async (req, res) => {
  try {
    const { productId } = req.body;

    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({ message: "Invalid product ID." });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found." });
    }

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = await Cart.create({
        user: req.user.id,
        items: [],
      });
    }

    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (existingItem) {
      if (existingItem.quantity >= product.stock) {
        return res.status(400).json({
          message: "Available stock limit reached.",
        });
      }

      existingItem.quantity += 1;
    } else {
      if (product.stock < 1) {
        return res.status(400).json({
          message: "Product is out of stock.",
        });
      }

      cart.items.push({
        product: productId,
        quantity: 1,
      });
    }

    await cart.save();

    cart = await Cart.findById(cart._id).populate("items.product");

    res.json({
      message: "Product added to cart.",
      cart,
    });
  } catch (error) {
    res.status(500).json({ message: "Unable to add product to cart." });
  }
});

// UPDATE CART QUANTITY
router.put("/:productId", protect, async (req, res) => {
  try {
    const { productId } = req.params;
    const quantity = Number(req.body.quantity);

    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({ message: "Invalid product ID." });
    }

    if (!Number.isInteger(quantity)) {
      return res.status(400).json({ message: "Invalid quantity." });
    }

    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found." });
    }

    const item = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (!item) {
      return res.status(404).json({ message: "Product not in cart." });
    }

    if (quantity <= 0) {
      cart.items = cart.items.filter(
        (item) => item.product.toString() !== productId
      );
    } else {
      const product = await Product.findById(productId);

      if (!product || quantity > product.stock) {
        return res.status(400).json({
          message: "Requested quantity exceeds available stock.",
        });
      }

      item.quantity = quantity;
    }

    await cart.save();

    const updatedCart = await Cart.findById(cart._id)
      .populate("items.product");

    res.json({ message: "Cart updated.", cart: updatedCart });
  } catch (error) {
    res.status(500).json({ message: "Unable to update cart." });
  }
});

// CLEAR CUSTOMER CART
router.delete("/clear", protect, async (req, res) => {
  try {
    const cart = await Cart.findOneAndUpdate(
      { user: req.user.id },
      { $set: { items: [] } },
      { new: true }
    ).populate("items.product");

    res.json({ message: "Cart cleared successfully.", cart });
  } catch (error) {
    res.status(500).json({ message: "Unable to clear cart." });
  }
});

// REMOVE PRODUCT FROM CART
router.delete("/:productId", protect, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found." });
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== req.params.productId
    );

    await cart.save();

    const updatedCart = await Cart.findById(cart._id)
      .populate("items.product");

    res.json({ message: "Product removed.", cart: updatedCart });
  } catch (error) {
    res.status(500).json({ message: "Unable to remove product." });
  }
});



module.exports = router;
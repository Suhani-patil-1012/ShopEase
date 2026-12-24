const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// GET ALL PRODUCTS (Public)
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Unable to fetch products." });
  }
});

// GET SINGLE PRODUCT (Public)
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid product ID." });
    }

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found." });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Unable to fetch product." });
  }
});

// ADD PRODUCT (Admin Only)
router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { name, category, price, image, description, stock } = req.body;

    if (!name || !category || price === undefined || !image || !description) {
      return res.status(400).json({ message: "All product fields are required." });
    }

    const product = await Product.create({
      name,
      category,
      price,
      image,
      description,
      stock,
    });

    res.status(201).json({
      message: "Product added successfully.",
      product,
    });
  } catch (error) {
    res.status(500).json({ message: "Unable to add product." });
  }
});

// UPDATE PRODUCT (Admin Only)
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid product ID." });
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found." });
    }

    res.json({
      message: "Product updated successfully.",
      product,
    });
  } catch (error) {
    res.status(500).json({ message: "Unable to update product." });
  }
});

// DELETE PRODUCT (Admin Only)
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid product ID." });
    }

    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found." });
    }

    res.json({ message: "Product deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Unable to delete product." });
  }
});

module.exports = router;
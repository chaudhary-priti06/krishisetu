const express = require("express");

const router = express.Router();

const Product = require("../models/Product");

/* ---------------- Add Product ---------------- */

router.post("/add", async (req, res) => {
  try {
    const product = await Product.create(req.body);

    res.json({
      success: true,
      message: "Product Added",
      product,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

/* ---------------- Get All Products ---------------- */

router.get("/", async (req, res) => {
  try {
    const products = await Product.find();

    res.json({
      success: true,
      products,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

/* ---------------- Delete Product ---------------- */

router.delete("/delete/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Product Deleted",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

module.exports = router;
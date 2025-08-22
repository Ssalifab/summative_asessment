
const express = require("express");
const router = express.Router();
const Product = require("../Models/productModels");

// GET route to display products
router.get("/products", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.render("products", { products });
  } catch (error) {
    console.error("Error fetching products:", error);
  }
});

// POST route to create a new product
router.post("/products",(req, res) => {
  const product = new Product(req.body);
  product
    .save()
    .then(() => {
      res.redirect("/products");
    })
    .catch((error) => {
      console.error("Error creating product:", error);
    });
});

module.exports = router;
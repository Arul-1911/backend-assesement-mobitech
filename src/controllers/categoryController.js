import express from "express";
import categoryModel from "../models/categoryModel.js";
import productModel from "../models/productModel.js";

export const categoryRouter = express.Router();

// 1. Write an endpoint to get all categories with the number of products in each
categoryRouter.get("/all", async (req, res) => {
  try {
    const categories = await categoryModel.find();

    // count products for each category
    const data = await Promise.all(
      categories.map(async (cat) => {
        const productCount = await productModel.countDocuments({ category_id: cat._id });
        return { ...cat.toObject(), productCount };
      }),
    );

    return res.json({
      data,
      count: data.length,
      message: "Categories fetched successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to get all categories",
    });
  }
});

// 2. Write an endpoint to delete a category only if no products are associated.
categoryRouter.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({
        message: "category ID is required field",
      });
    }

    // check if any products exist under this category
    const productCount = await productModel.countDocuments({ category_id: id });

    if (productCount > 0) {
      return res.status(400).json({
        message: "Cannot delete category, it has associated products",
      });
    }

    const field = await categoryModel.findByIdAndDelete(id);
    if (!field) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    return res.json({
      field,
      message: "category deleted successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to delete category",
    });
  }
});

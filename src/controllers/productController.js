import express from "express";
import productModel from "../models/productModel.js";
import orderModel from "../models/ordersModel.js";

export const productRouter = express.Router();

// 3. Write an endpoint to fetch products that have never been ordered.
productRouter.get("/all/never-ordered", async (req, res) => {
  try {
    const orderedProductIds = await orderModel.distinct("product_id");

    const neverOrdered = await productModel.find({
      _id: { $nin: orderedProductIds },
    });

    return res.json({
      data: neverOrdered,
      message: "Products fetched successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to get all products",
    });
  }
});

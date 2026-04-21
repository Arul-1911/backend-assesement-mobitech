import express from "express";
import customerModel from "../models/customerModel.js";
import orderModel from "../models/ordersModel.js";

export const customerRouter = express.Router();

// 4. Write an endpoint to get customer details along with their total number of orders.
customerRouter.get("/all-orders/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    if (!userId) {
      return res.status(400).json({
        message: "userId is required field",
      });
    }

    const customerData = await customerModel.findById(userId);
    if (!customerData) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    const allOrders = await orderModel.find({ customer_id: userId });

    return res.json({
      customer: customerData,
      totalOrders: allOrders.length,
      message: "Data fetched successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to get all orders",
    });
  }
});

// 5. Write an endpoint to search customers by name
customerRouter.get("/search", async (req, res) => {
  try {
    const { name } = req.query;
    if (!name) {
      return res.status(400).json({
        message: "Failed to fetch customers, name is required",
      });
    }

    // case-insensitive partial match
    const data = await customerModel.find({
      name: { $regex: name, $options: "i" },
    });

    return res.json({
      data,
      message: "customers fetched successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to fetch customers",
    });
  }
});

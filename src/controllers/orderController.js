import express from "express";
import orderModel from "../models/ordersModel.js";
import productModel from "../models/productModel.js";

export const orderRouter = express.Router();

// Write an endpoint to get all orders for a customer.
orderRouter.get("/all/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    if (!userId) {
      return res.status(400).json({
        message: "Customer id is required",
      });
    }
    const orders = await orderModel.find({ customer_id: userId });
    return res.json({
      data: orders,
      message: "Orders fetched successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to get all orders",
    });
  }
});

// 7. Write an endpoint to get orders with status 'PENDING' older than 7 days
orderRouter.get("/pending", async (req, res) => {
  try {
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

    const orders = await orderModel.find({
      status: "PENDING",
      created_at: {
        $lte: sevenDaysAgo,
      },
    });

    return res.json({
      orders,
      message: "Orders fetched successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to get all orders",
    });
  }
});

// 8. Write an endpoint to list all products ordered in a specific date range.
orderRouter.get("/products-by-date", async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    if (!startDate || !endDate) {
      return res.status(400).json({
        message: "startDate and endDate are required query params",
      });
    }

    // find orders within the date range
    const orders = await orderModel.find({
      created_at: {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      },
    });

    // collect unique product ids from those orders
    const productIds = [...new Set(orders.map((o) => o.product_id.toString()))];

    const allProducts = await productModel.find({ _id: { $in: productIds } });

    return res.json({
      data: allProducts,
      message: "Products fetched successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to get all products",
    });
  }
});

// 9. Write an endpoint to find the product with the highest number of orders in the last 30 days.
orderRouter.get("/highest-orders", async (req, res) => {
  try {
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    const orders = await orderModel.find({
      created_at: {
        $gte: thirtyDaysAgo,
      },
    });

    if (orders.length === 0) {
      return res.json({
        data: null,
        message: "No orders found in the last 30 days",
      });
    }

    // count orders per product
    const storage = new Map();
    for (let order of orders) {
      const pid = order.product_id.toString();
      storage.set(pid, (storage.get(pid) || 0) + 1);
    }

    let max = 0;
    let maxId = "";

    storage.forEach((val, key) => {
      if (val > max) {
        max = val;
        maxId = key;
      }
    });

    const product = await productModel.findById(maxId);

    return res.json({
      data: product,
      orderCount: max,
      message: "Product fetched successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to fetch product",
    });
  }
});

// 10. Write an endpoint to cancel an order and restore product stock.
orderRouter.put("/cancel/:orderId", async (req, res) => {
  try {
    const { orderId } = req.params;
    if (!orderId) {
      return res.status(400).json({
        message: "OrderId is required field",
      });
    }

    const order = await orderModel.findByIdAndUpdate(
      orderId,
      {
        status: "CANCELLED",
      },
      {
        new: true,
      },
    );

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    const productId = order.product_id;

    await productModel.findByIdAndUpdate(
      productId,
      {
        $inc: {
          stock: 1,
        },
      },
      { new: true },
    );

    return res.json({
      message: "Order cancelled successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Failed to cancel order",
    });
  }
});

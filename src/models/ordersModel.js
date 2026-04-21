import mongoose from "mongoose";

const ordersSchema = new mongoose.Schema({
  customer_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "customer",
  },
  product_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "product",
  },
  total_amount: {
    type: Number,
    required: [true, "total amount is required field"],
  },
  status: {
    type: String,
    enum: {
      values: ["PENDING", "PAID", "CANCELLED"],
      message: "{VALUE} is not supported",
    },
  },
  created_at: {
    type: Date,
    default: Date.now(),
  },
});

const orderModel = mongoose.model("order", ordersSchema);

export default orderModel;

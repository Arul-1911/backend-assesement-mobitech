import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  category_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "category",
  },
  name: {
    type: String,
    required: [true, "name is required field"],
    trim: true,
    maxLength: 150,
  },
  price: {
    type: String,
    required: [true, "price is required field"],
  },
  stock: {
    type: Number,
    required: [true, "stock is required field"],
  },
  created_at: {
    type: Date,
    default: Date.now(),
  },
});

const productModel = mongoose.model("product", productSchema);

export default productModel;

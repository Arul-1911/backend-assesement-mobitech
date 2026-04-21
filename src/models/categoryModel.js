import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "name is required field"],
    trim: true,
    maxLength: 100,
  },
  description: {
    type: String,
    trim: true,
  },
  created_at: {
    type: Date,
    default: Date.now(),
  },
});

const categoryModel = mongoose.model("category", categorySchema);

export default categoryModel;

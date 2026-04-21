import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "name is required field"],
    trim: true,
    maxLength: 100,
  },
  email: {
    type: String,
    maxLength: 100,
    unique: true,
    required: [true, "email is required field"],
  },
  phone: {
    type: Number,
    maxLength: 20,
    required: [true, "phone is required field"],
  },
  created_at: {
    type: Date,
    default: Date.now(),
  },
});

const customerModel = mongoose.model("customer", customerSchema);

export default customerModel;

import express from "express";
import { categoryRouter } from "./src/controllers/categoryController.js";
import { customerRouter } from "./src/controllers/customerController.js";
import { orderRouter } from "./src/controllers/orderController.js";
import { productRouter } from "./src/controllers/productController.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  return res.send("server is running");
});

app.use("/category", categoryRouter);
app.use("/customer", customerRouter);
app.use("/order", orderRouter);
app.use("/product", productRouter);

app.use("/", (req, res) => {
  return res.status(404).send("Route not found");
});

const PORT = 5000;

app.listen(PORT, () => console.log(`Server is running on ${PORT}`));

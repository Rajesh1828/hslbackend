import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import connectCloudinary from "./config/cloudary.js";
import productRouter from "./routes/productRoutes.js";
import adminRouter from "./routes/adminRoute.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect DB & Cloudinary
connectDB();
connectCloudinary();

// Test route
app.get("/", (req, res) => {
  res.send("Hello from server");
});

// Routes
app.use("/api/product", productRouter);
app.use("/api/admin", adminRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

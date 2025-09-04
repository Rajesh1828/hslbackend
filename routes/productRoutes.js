import express from "express";
import upload from "../middleware/multer.js";
import { addProduct, getAllProducts, getSingleProduct, deleteProduct } from "../controllers/productController.js";
import adminAuth from "../middleware/adminAuth.js";

const productRouter = express.Router();

// Must match frontend FormData.append("image", file)
productRouter.post("/add",adminAuth ,upload.single("images"), addProduct);
productRouter.get("/list", getAllProducts);
productRouter.get("/getSingleProduct/:id", getSingleProduct);
productRouter.delete("/delete/:id", adminAuth, deleteProduct);

export default productRouter;

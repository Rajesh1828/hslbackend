import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    sizes: { type: [String], required: true },
    material: { type: String, required: true },
    images: { type: [String], required: true },
    code: { type: String, required: true, unique: true },
    model: { type: String, required: true },
    category: { type: String, required: true },
    brand: { type: String, required: true },
    features: { type: String, required: true },
    date: { type: Date, default: Date.now }
}, { timestamps: true });

const productModel = mongoose.models.product || mongoose.model("product", productSchema);

export default productModel;

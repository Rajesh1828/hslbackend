import { v2 as cloudinary } from 'cloudinary';
import productModel from '../models/productModel.js';



const addProduct = async (req, res) => {

    try {
        const { name, description, price, sizes,material, code,model,category, brand, features } = req.body;
        const image = req.file;

        // Validate required fields
        if (!name || !description || !price || !sizes || !material || !code || !model || !category || !brand || !features) {
            return res.status(400).json({ success: false, message: "All fields are required" });
        }

        if (!image) {
            return res.status(400).json({ success: false, message: "Image is required" });
        }

        // Upload to Cloudinary
        const uploaded = await cloudinary.uploader.upload(image.path, {
            resource_type: "image",
            folder: "products"
        });

        // Create product in DB
        const newProduct = await productModel.create({
            name,
            description,
            price: Number(price),
            sizes: Array.isArray(sizes) ? sizes : JSON.parse(sizes),
            material,
            code,
            model,
            category,
            brand,
            features,
            images: [uploaded.secure_url]
        });

        return res.status(201).json({
            success: true,
            message: "Product added successfully",
            product: newProduct
        });

    } catch (error) {
        console.error("Error in adding product", error);
        return res.status(500).json({ success: false, message: "Server Error" });
    }
};



const getAllProducts = async (req, res) => {
    try {
        const products = await productModel.find({});
        res.status(200).json({ success: true, products })
    } catch (error) {
        console.log(error);
    }
}



const getSingleProduct = async (req, res) => {


}



const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await productModel.findByIdAndDelete(id);
        res.status(200).json({ success: true, product })
    } catch (error) {
        console.log("Error in deleting product", error);
        res.status(500).json({ success: false, message: "Server Error" })

    }
}



export { addProduct, getAllProducts, getSingleProduct, deleteProduct }
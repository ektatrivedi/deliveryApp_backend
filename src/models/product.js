import mongoose from "mongoose";
import Category from "./category.js";
const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    image: { type: String, required: true },
    price: { type: Number, required: true },
    discounPrice: { type: Number },
    quantity: { type: Number, required: true },

    Category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true,
    },
});

const product = mongoose.model("Product", productSchema);

export default product;
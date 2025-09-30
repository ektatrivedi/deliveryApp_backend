import "dotenv/config.js";
import mongoose from "mongoose";
import { categories } from "./seedData";

async function seedDataBase() {

    try{
        
        await mongoose.connect(process.env.MONGO_URI);
        await Product.deleteMany({});
        await Category.deleteMany({});

        const categoryDocs = await Category.insertMany(categories);

        const categoryMap = categoryDocs.reduce((map, category) => {

            map[category.name] = category._id;

        }, {})

        const productWithCategoryIds = products.map((product) => ({
            ...product,
            category: categoryMap[product.category],
        }));

            await Product.insertMany(productWithCategoryIds);

            console.log("DATABASE SEEDED SUCCESSFULLY");


        console.log("Database Seeded Successfully");

    } catch(error){
        console.log("Error Seeding database:", error);
    } finally {
        mongoose.connection.close();
    }
}
    
seedDataBase();
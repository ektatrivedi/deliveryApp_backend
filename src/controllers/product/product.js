import product from '../../models/product.js';

export const getProductsByCategoryId = async (req, reply) => {
    const { categoryId } = req.params;
    try {
        const products = await product.find({ category: categoryId })

        .select("-category")
        .exac();
        
        return reply.send(products);
    } catch (error) {
        return reply.status(500).send({message: "Internal Server Error", error});
    }
};
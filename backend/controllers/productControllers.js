const Product = require('../models/productModel');

//Get Products - /api/v1/products
exports.getProducts = async(req,res,next)=>{
    const products= await Product.find();
    res.status(200).json({
        success:true,
        count:products.length,
        products
    })
}
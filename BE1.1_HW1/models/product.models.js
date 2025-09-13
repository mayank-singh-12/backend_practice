const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
    name:String,
    category:String,
    info:String,
    color:[
        {
            type:String,
            enum: ["blue","red","green","orange","black"]
        }
    ],
    size:Number,
    price:Number
})

const Product = mongoose.model("Product",ProductSchema);

module.exports = Product;

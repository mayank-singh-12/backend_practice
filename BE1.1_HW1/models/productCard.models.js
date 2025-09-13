const mongoose = require("mongoose");

const ProductCardSchema = new mongoose.Schema({
    image:String,
    heading:String,
    price:Number,
    discount:Number,
    itemCount:Number,
    details:[{type:String}],
    overallRating: Number,
    ratingsCount: Number,
    reviewsCount: Number
})

const ProductCard = mongoose.model("ProductCard", ProductCardSchema);

module.exports = ProductCard;

const mongoose = require("mongoose");

const ProductCardSchema = new mongoose.Schema({
  imageUrl: String,
  brandName: String,
  detail: String,
  price: Number,
  discount: Number,
  offers: [{ type: String }],
  ratingsCount: Number,
  reviewsCount: Number,
  varients: [{type:String}],
  wifiConnectivity: Boolean
});

const ProductCard = mongoose.model("ProductCard", ProductCardSchema);

module.exports = ProductCard;
const mongoose = require("mongoose");

const FruitImageSchema = new mongoose.Schema({
    fruitName:String,
    fruitInfo:String,
    calories: Number,
    carbs: Float32Array,
    protein: Float32Array,
    fat: Float32Array
})

const FruitImage = mongoose.model("FruitImage", FruitImageSchema);

module.exports = FruitImage;

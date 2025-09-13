const mongoose = require("mongoose");

const RecipeCardSchema = new mongoose.Schema({
    name: String,
    tagLine: String,
    servings: Number,
    preppingTime: String,
    cookingTime: String,
    ingredients: [{type:String}],
    directions: [{type:String}],
    notes: String
})

const RecipeCard = mongoose.model("RecipeCard", RecipeCardSchema);

module.exports = RecipeCard;
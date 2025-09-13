const mongoose = require("mongoose");

const CreditCardSchema = new mongoose.Schema({
    companyName: String,
    cardNumber: Number,
    validThru: String,
    cardHolder: String
})

const CreditCard = mongoose.model("CreditCard",CreditCardSchema);

module.exports = CreditCard;
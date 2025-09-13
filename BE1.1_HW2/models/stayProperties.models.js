const mongoose = require("mongoose");

const StayPropertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  location: String,
  pricePerNight: Number,
  capacity: Number,
  isPetFriendly: { type: Boolean, default: false },
  hasWiFi: { type: Boolean, default: false },
  hasParking: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
},
{
    timestamps:true
});

const StayProperty = mongoose.model("StayProperty", StayPropertySchema);

module.exports = StayProperty;
const mongoose = require("mongoose");

const ProfileSchema = new mongoose.Schema({
    fullName: String,
    username: String,
    bio:String,
    profilrUrl:String,
    followingCount: Number,
    followerCount: Number,
    companyName: String,
    location: String,
    portfolioUrl: String
})

const Profile = mongoose.model("Profile", ProfileSchema);

module.exports = Profile;

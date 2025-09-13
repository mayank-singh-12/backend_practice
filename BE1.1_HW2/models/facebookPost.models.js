const mongoose = require("mongoose");

const FacebookPostSchema = new mongoose.Schema({
  username: String,
  date: Date,
  description: String,
  tags: [{ type: String }],
  imageUrl: String,
  likesCount: Number,
  commentsCount: Number,
  shareCount: Number,
});

const FacebookPost = mongoose.model("FacebookPost", FacebookPostSchema);

module.exports = FacebookPost;

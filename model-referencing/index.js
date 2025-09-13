const mongoose = require("mongoose");
const { initializeDatabase } = require("./db/db.connect");
const User = require("./models/users.model");
const Post = require("./models/posts.model");

initializeDatabase();

const addUser = async (userDetail) => {
  try {
    const user = new User(userDetail);
    const saveData = await user.save();
    console.log("User saved.");
  } catch (error) {
    console.log("Error:", error);
  }
};

// addUser({ name: "Mayank", email: "abc@gmail.com" });

const postData = {
  title: "John wick",
  content: "Greate movie,must watch.",
  author: "683fbb7b2afaf7eec756764d",
};

const addPost = async (postData) => {
  try {
    const post = new Post(postData);
    await post.save();
  } catch (error) {
    console.log("error:", error);
  }
};

// addPost(postData);

const readPosts = async () => {
  try {
    const posts = await Post.find().populate("author");
    console.log(posts);
  } catch (error) {
    console.log("Error:", error);
  }
};

readPosts();

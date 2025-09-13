const mongoose = require("mongoose");

const TodosSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    priority: { type: String, enum: ["Low", "Medium", "High"] },
    dueDate: Date,
    completed: { type: Boolean, default: false },
    tags: [{ type: String }],
  },
  {
    timestamps: true,
  }
);

const Todos = mongoose.model("Todos", TodosSchema);

module.exports(Todos);
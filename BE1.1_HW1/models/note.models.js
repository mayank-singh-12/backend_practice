const mongoose = require("mongoose");

const NoteSchema = new mongoose.Schema(
    {
        title:String,
        content:String,
        category:{type:String,enum: ["Personal", "Work", "Study", "Ideas", "Journal", "Other"]},
        tags:[{type:String}],
    },
    {
        timeStamps:true
    }
)

const Note = mongoose.model("Note",NoteSchema);

module.exports = Note;

const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema({
    studentRegistrationNumber: String,
    studentId: String,
    studentName: String,
    fatherGuardianName: String,
    class: String,
    emergencyContact: Number
})

const Student = mongoose.model("Student", StudentSchema);

module.exports = Student;
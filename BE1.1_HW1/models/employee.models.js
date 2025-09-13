const mongoose = require("mongoose");

const EmployeeSchema = new mongoose.Schema({
    id: String,
    name: String,
    designation: String,
    dob: String,
    mail: String,
    telNo: Number,
    address: String
})

const Employee = mongoose.model("employee",EmployeeSchema);

module.exports = Employee;
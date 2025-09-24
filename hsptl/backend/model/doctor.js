const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  name: String,
  specialization: String,
  phone: String,
  email: String,
  experience: Number,
  department: String,
  photo: String, // store file path
});

module.exports = mongoose.model("Doctor", doctorSchema);

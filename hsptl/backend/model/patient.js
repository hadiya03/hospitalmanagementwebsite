const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  gender: String,
  contact: String,
  address: String,
  lastVisit: String, // matches your frontend field
});

module.exports = mongoose.model("Patient", patientSchema);


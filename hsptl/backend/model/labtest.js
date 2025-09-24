const mongoose = require("mongoose");

const labTestSchema = new mongoose.Schema({
  patientName: { type: String, required: true },
  age: { type: Number },
  testName: { type: String, required: true },
  sugarLevel: { type: Number },
  bloodPressure: { type: String },
  hemoglobin: { type: Number },
  cholesterol: { type: Number },
  wbc: { type: Number },
  rbc: { type: Number },
  notes: { type: String },
  status: {
    type: String,
    enum: ["Pending", "In Progress", "Completed"],
    default: "Pending",
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("LabTest", labTestSchema);




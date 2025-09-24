/*const mongoose = require("mongoose");

const billingSchema = new mongoose.Schema(
  {
    patientName: { type: String, required: true },
    age: { type: Number },
    doctor: { type: String },
    address: { type: String },
    items: [
      {
        name: { type: String },
        price: { type: Number },
        quantity: { type: Number },
      },
    ],
    taxRate: { type: Number, default: 8.25 },
    total: { type: Number },
    paymentMode: { type: String },
    isPaid: { type: Boolean, default: false },
    invoiceNo: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Billing", billingSchema);*/





const mongoose = require("mongoose");

const billingSchema = new mongoose.Schema(
  {
    patientName: { type: String, required: true },
    age: { type: Number },
    doctor: { type: String },
    address: { type: String },
    items: [
      {
        name: { type: String },
        price: { type: Number },
        quantity: { type: Number },
      },
    ],
    taxRate: { type: Number, default: 8.25 },
    total: { type: Number },
    paymentMode: { type: String },
    isPaid: { type: Boolean, default: false },
    invoiceNo: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Billing", billingSchema);


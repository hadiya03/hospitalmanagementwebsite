/*const express = require("express");
const router = express.Router();
const Billing = require("../model/billing");

// Add new billing
router.post("/add", async (req, res) => {
  try {
    const billing = new Billing(req.body);
    await billing.save();
    res.send({ message: "Billing record added successfully" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

// View all billing records
router.get("/view", async (req, res) => {
  try {
    const data = await Billing.find();
    res.send(data);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

// Delete a billing record by ID
router.delete("/delete/:id", async (req, res) => {
  try {
    const deleted = await Billing.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).send({ message: "Billing record not found" });
    res.send({ message: "Billing record deleted" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

module.exports = router;*/



/*const express = require("express");
const router = express.Router();
const Billing = require("../model/billing");

// Add new billing record
router.post("/add", async (req, res) => {
  try {
    const billing = new Billing(req.body);
    await billing.save();
    res.status(201).send({ message: "Billing record added", billing });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

// Get all billing records
router.get("/view", async (req, res) => {
  try {
    const data = await Billing.find();
    res.send(data);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

module.exports = router;*/




const express = require("express");
const router = express.Router();
const Billing = require("../model/billing");

// Add new billing record
router.post("/add", async (req, res) => {
  console.log("Incoming billing data:", req.body); // debug
  try {
    const billing = new Billing(req.body);
    await billing.save();
    console.log("Saved billing:", billing);
    res.status(201).json({ message: "Billing record added", billing });
  } catch (error) {
    console.error("Error saving billing:", error);
    res.status(500).json({ message: error.message });
  }
});

// Get all billing records
router.get("/view", async (req, res) => {
  try {
    const data = await Billing.find();
    res.status(200).json(data);
  } catch (error) {
    console.error("Error fetching billing:", error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

const express = require("express");
const router = express.Router();
const LabTest = require("../model/labtest");

// ➕ Create Lab Test
router.post("/", async (req, res) => {
  try {
    const labTest = new LabTest(req.body);
    await labTest.save();
    res.status(201).json(labTest);
  } catch (error) {
    console.error("❌ LabTest Save Error:", error.message);
    res.status(400).json({ message: error.message });
  }
});

// 📖 Get All Lab Tests
router.get("/", async (req, res) => {
  try {
    const labTests = await LabTest.find();
    res.json(labTests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✏️ Update Lab Test
router.put("/:id", async (req, res) => {
  try {
    const updated = await LabTest.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Lab Test not found" });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ❌ Delete Lab Test
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await LabTest.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Lab Test not found" });
    res.json({ message: "Lab Test deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;





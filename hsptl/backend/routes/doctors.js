const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Doctor = require("../model/doctor");

const router = express.Router();

// ---------------- MULTER SETUP ----------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, "../uploads/doctors");

    // Ensure uploads folder exists
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }

    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // unique file name
  },
});

const upload = multer({ storage });

// ---------------- ROUTES ----------------

// ➕ Add doctor
router.post("/add", upload.single("photo"), async (req, res) => {
  try {
    const doctorData = {
      name: req.body.name,
      specialization: req.body.specialization,
      department: req.body.department,
      experience: req.body.experience,
      phone: req.body.phone,
      email: req.body.email,
      photo: req.file ? `/uploads/doctors/${req.file.filename}` : null,
    };

    const doctor = new Doctor(doctorData);
    await doctor.save();

    res.send({ message: "Doctor added successfully", doctor });
  } catch (error) {
    console.error("Doctor Add Error:", error);
    res.status(500).send({ message: "Operation failed", error: error.message });
  }
});

// 📄 Get all doctors
router.get("/", async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.send(doctors);
  } catch (error) {
    console.error("Fetch Doctors Error:", error);
    res.status(500).send({ message: "Failed to fetch doctors" });
  }
});

// ✏️ Update doctor
router.put("/update/:id", upload.single("photo"), async (req, res) => {
  try {
    const updateData = {
      name: req.body.name,
      specialization: req.body.specialization,
      department: req.body.department,
      experience: req.body.experience,
      phone: req.body.phone,
      email: req.body.email,
    };

    if (req.file) {
      updateData.photo = `/uploads/doctors/${req.file.filename}`;
    }

    const updatedDoctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.send({ message: "Doctor updated successfully", doctor: updatedDoctor });
  } catch (error) {
    console.error("Doctor Update Error:", error);
    res.status(500).send({ message: "Update failed", error: error.message });
  }
});

// 🗑️ Delete doctor
router.delete("/delete/:id", async (req, res) => {
  try {
    await Doctor.findByIdAndDelete(req.params.id);
    res.send({ message: "Doctor deleted successfully" });
  } catch (error) {
    console.error("Doctor Delete Error:", error);
    res.status(500).send({ message: "Delete failed", error: error.message });
  }
});

module.exports = router;


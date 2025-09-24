const express = require("express");
const Appointment = require("../model/appointment");

const router = express.Router();

// Create Appointment
router.post("/", async (req, res) => {
  try {
    const { patient, doctor, date, time } = req.body;

    if (!patient || !doctor || !date || !time) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newAppointment = new Appointment({ patient, doctor, date, time });
    await newAppointment.save();

    res.status(201).json(newAppointment);
  } catch (err) {
    console.error("Booking error:", err);
    res.status(500).json({ message: "Failed to book appointment" });
  }
});

// Get all appointments
router.get("/", async (req, res) => {
  try {
    const appointments = await Appointment.find();
    res.json(appointments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching appointments" });
  }
});

// Delete appointment
router.delete("/:id", async (req, res) => {
  try {
    await Appointment.findByIdAndDelete(req.params.id);
    res.json({ message: "Appointment deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error deleting appointment" });
  }
});

module.exports = router;

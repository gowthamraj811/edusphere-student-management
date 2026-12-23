
const express = require("express");
const router = express.Router();

const Attendance = require("../models/Attendance");

// Get all attendance records
router.get("/", async (req, res) => {
  try {
    const records = await Attendance.find()
      .populate("student", "name email department");

    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Mark attendance
router.post("/", async (req, res) => {
  try {
    const { student, date, status } = req.body;

    const record = await Attendance.findOneAndUpdate(
      { student, date },
      { student, date, status },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json(record);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;

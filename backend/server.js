const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Student Routes
app.use("/api/students", studentRoutes);

// Attendance Routes
app.use("/api/attendance", attendanceRoutes);

connectDB();

app.get("/", (req, res) => {
  res.send("EduSphere Backend API is Running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
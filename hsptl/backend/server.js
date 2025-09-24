




/*const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const path = require("path");

// Models
require("./connection"); // MongoDB connection
const User = require("./model/user");
const Patient = require("./model/patient");
const LabTest = require("./model/labtest");
const Billing = require("./model/billing"); // Billing model

// Routes
const appointmentsRoute = require("./routes/appointments");
const doctorsRoute = require("./routes/doctors");
const labTestsRoute = require("./routes/labtests");
const billingRoutes = require("./routes/Billing"); // Billing route
const patientRoutes = require("./routes/patient"); // Patient route

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Serve uploaded doctor photos
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// JWT secret
const JWT_SECRET = "supersecretkey";

// ---------------- AUTH ROUTES ----------------

// Register
app.post("/api/auth/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password)
      return res.status(400).send({ message: "All fields required" });

    if (password.length < 8)
      return res.status(400).send({ message: "Password must be at least 8 chars" });

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).send({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ username, email, password: hashedPassword });

    res.send({ message: "User registered successfully" });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).send({ message: "Signup failed" });
  }
});

// Login
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).send({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).send({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "1h" });
    res.send({ message: "Login successful", token });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Login failed" });
  }
});

// ---------------- PATIENT ROUTES ----------------
app.use("/api/patients", patientRoutes); // Patient route

// ---------------- OTHER ROUTES ----------------
app.use("/api/appointments", appointmentsRoute);
app.use("/api/doctors", doctorsRoute);
app.use("/api/labtests", labTestsRoute);
app.use("/api/billing", billingRoutes); // Billing route

// ---------------- SERVER ----------------
const PORT = 3004;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});*/



const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const path = require("path");

// Models
require("./connection"); // MongoDB connection
const User = require("./model/user");
const Patient = require("./model/patient");
const LabTest = require("./model/labtest");
const Billing = require("./model/billing"); // Billing model

// Routes
const appointmentsRoute = require("./routes/appointments");
const doctorsRoute = require("./routes/doctors");
const labTestsRoute = require("./routes/labtests");
const billingRoutes = require("./routes/billing"); // Corrected route name (lowercase 'billing')
const patientRoutes = require("./routes/patient"); // Patient route

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Serve uploaded doctor photos
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// JWT secret
const JWT_SECRET = "supersecretkey";

// ---------------- AUTH ROUTES ----------------

// Register
app.post("/api/auth/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password)
      return res.status(400).send({ message: "All fields required" });

    if (password.length < 8)
      return res.status(400).send({ message: "Password must be at least 8 chars" });

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).send({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ username, email, password: hashedPassword });

    res.send({ message: "User registered successfully" });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).send({ message: "Signup failed" });
  }
});

// Login
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).send({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).send({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "1h" });
    res.send({ message: "Login successful", token });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: "Login failed" });
  }
});

// ---------------- PATIENT ROUTES ----------------
app.use("/api/patients", patientRoutes); // Patient route

// ---------------- OTHER ROUTES ----------------
app.use("/api/appointments", appointmentsRoute);
app.use("/api/doctors", doctorsRoute);
app.use("/api/labtests", labTestsRoute);
app.use("/api/billing", billingRoutes); // Billing route

// ---------------- SERVER ----------------
const PORT = 3004;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});






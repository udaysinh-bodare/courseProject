
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const studentRoutes = require("./routes/student.routes");
const videoRoutes = require("./routes/video.routes");
const courseRoutes = require("./routes/courses.routes");

const app = express();

// ======================
// CORS Configuration
// ======================
const corsOptions = {
  origin: "https://course-project-ten-alpha.vercel.app",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "token"],
};

app.use(cors(corsOptions));

// ======================
// Global Middlewares
// ======================
app.use(express.json());

// ======================
// Routes
// ======================
app.use("/api/student", studentRoutes);
app.use("/api/video", videoRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);

// ======================
// Health Check
// ======================
app.get("/", (req, res) => {
  res.send({
    status: "OK",
    message: "SUNBEAM PROJECT API running",
  });
});

// ======================
// 404 Handler
// ======================
app.use((req, res) => {
  res.status(404).send({
    status: "ERROR",
    message: "API endpoint not found",
  });
});

module.exports = app;

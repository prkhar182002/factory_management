const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: false,
  }),
);
app.use(express.json());

connectDB();

app.get("/", (_req, res) => {
  res.json({ status: "OK", message: "Inventory backend is running." });
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/material", require("./routes/materialRoutes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Server running on port ${PORT}`);
});


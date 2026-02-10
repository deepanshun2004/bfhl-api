require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const bfhlRoutes = require("./routes/bfhl");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "10kb" }));

app.use("/", bfhlRoutes);

// 404 Route
app.use((req, res) => {
  res.status(404).json({
    is_success: false,
    message: "Route not found"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const express = require("express");
const router = express.Router();

const fibonacci = require("../utils/fibonacci");
const prime = require("../utils/prime");
const lcm = require("../utils/lcm");
const hcf = require("../utils/hcf");
const aiResponse = require("../utils/ai");

const email = process.env.OFFICIAL_EMAIL;

/* ---------------- HEALTH ---------------- */
router.get("/health", (req, res) => {
  return res.status(200).json({
    is_success: true,
    official_email: email
  });
});

/* ---------------- BFHL ---------------- */
router.post("/bfhl", async (req, res) => {
  try {
    if (!req.body || typeof req.body !== "object") {
      return res.status(400).json({
        is_success: false,
        message: "Invalid JSON body"
      });
    }

    const keys = Object.keys(req.body);

    if (keys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        message: "Exactly one key required"
      });
    }

    const key = keys[0];
    const value = req.body[key];
    let result;

    switch (key) {
      case "fibonacci":
        if (typeof value !== "number" || value < 0)
          throw new Error("Invalid fibonacci input");
        result = fibonacci(value);
        break;

      case "prime":
        if (!Array.isArray(value))
          throw new Error("Invalid prime input");
        result = prime(value);
        break;

      case "lcm":
        if (!Array.isArray(value))
          throw new Error("Invalid lcm input");
        result = lcm(value);
        break;

      case "hcf":
        if (!Array.isArray(value))
          throw new Error("Invalid hcf input");
        result = hcf(value);
        break;

      case "AI":
        if (typeof value !== "string")
          throw new Error("Invalid AI input");
        result = await aiResponse(value);
        break;

      default:
        return res.status(400).json({
          is_success: false,
          message: "Invalid key"
        });
    }

    return res.status(200).json({
      is_success: true,
      official_email: email,
      data: result
    });

  } catch (error) {
    return res.status(400).json({
      is_success: false,
      message: error.message
    });
  }
});

module.exports = router;

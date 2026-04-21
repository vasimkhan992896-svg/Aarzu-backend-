import express from "express";
const router = express.Router();

router.post("/", async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ reply: "Message required" });
  }

  // Dummy reply (abhi AI connect nahi hai)
  res.json({
    reply: "Tumne bola: " + message
  });
});

export default router;
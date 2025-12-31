import express from "express";

const router = express.Router();

router.post("/contact", (req, res) => {
  res.json({
    success: true,
    message: "Contact request received",
  });
});

export default router;

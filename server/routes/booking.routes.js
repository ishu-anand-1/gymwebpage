import express from "express";

const router = express.Router();

router.post("/book-class", (req, res) => {
  res.json({
    success: true,
    message: "Class booked successfully",
  });
});

export default router;

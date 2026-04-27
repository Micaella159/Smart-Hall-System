import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  res.send("Payment route working");
});

export default router;
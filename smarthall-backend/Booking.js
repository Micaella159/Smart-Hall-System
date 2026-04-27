import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  hallId: { type: mongoose.Schema.Types.ObjectId, ref: "Hall" },
  date: String,
  status: { type: String, default: "pending" },
  totalCost: Number
});

export default mongoose.model("Booking", bookingSchema);
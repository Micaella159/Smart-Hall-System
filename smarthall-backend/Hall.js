import mongoose from "mongoose";

const hallSchema = new mongoose.Schema({
  name: String,
  capacity: Number,
  price: Number,
  amenities: [String],
  image: String
});

export default mongoose.model("Hall", hallSchema);
import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    purchased: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model("Item", itemSchema);
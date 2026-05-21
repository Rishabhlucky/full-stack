import mongoose from "mongoose";

const TodoSchema = new mongoose.Schema(
  {
    title: String,
    subtitle: String,
    marks:Number
  },
  { timestamps: true }
);

export default mongoose.models.Ourtodo ||
  mongoose.model("Ourtodo", TodoSchema);



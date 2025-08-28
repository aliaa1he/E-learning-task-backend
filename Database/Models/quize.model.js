import mongoose from "mongoose";

const quizSchema = new mongoose.Schema({
  title: { type: String, required: true },
  topics: { type: [String], required: true },
  date: { type: Date, required: true },
  questions: { type: [String], required: true },
  type: { type: String, enum: ["unit quiz", "assignment"], required: true },
}, { timestamps: true });

export const Quizzes =  mongoose.model("quizzes", quizSchema);
export default Quizzes;

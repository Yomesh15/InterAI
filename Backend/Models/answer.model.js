import mongoose from "mongoose"


const answerSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  answers: { type: [String], required: true },
  score: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});


const Answer = mongoose.model("Answer-InterAI", answerSchema);
export default Answer
import mongoose from "mongoose";

const ExamSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true
    },

    questions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Question"
      }
    ],

    totalQuestions: {
      type: Number,
      default: 0
    },

    duration: {
      type: Number,
      default: 60
    },

    launchAt: {
      type: Date,
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.models.Exam ||
  mongoose.model("Exam", ExamSchema);

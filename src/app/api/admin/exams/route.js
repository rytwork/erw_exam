import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";

import Exam from "@/models/Exam";
import Question from "@/models/Question";

/* ================= GET ================= */
export async function GET(req) {
  const user = verifyToken(req);

  if (!user || user.role !== "admin") {
    return Response.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  await connectDB();

  const exams = await Exam.find()
    .populate("categoryId", "name")
    .sort({ createdAt: -1 });

  return Response.json(exams);
}

/* ================= POST ================= */
export async function POST(req) {
  const user = verifyToken(req);

  if (!user || user.role !== "admin") {
    return Response.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  await connectDB();

  const { title, categoryId, duration, launchAt } = await req.json();

  if (!title || !categoryId || !launchAt) {
    return Response.json({ success: false, message: "All fields required" }, { status: 400 });
  }

  const launchDate = new Date(`${launchAt}:00`);

  if (isNaN(launchDate.getTime())) {
    return Response.json({ success: false, message: "Invalid launch time" }, { status: 400 });
  }

  if (launchDate <= new Date()) {
    return Response.json({ success: false, message: "Launch must be in future" }, { status: 400 });
  }

  let questions = await Question.find({ categoryId });

  if (!questions.length) {
    return Response.json(
      { success: false, message: "No questions in category" },
      { status: 400 }
    );
  }

  questions = questions.sort(() => 0.5 - Math.random());
  const selected = questions.slice(0, 35);

  const exam = await Exam.create({
    title,
    categoryId,
    questions: selected.map(q => q._id),
    totalQuestions: selected.length,
    duration: duration || 60,
    launchAt: launchDate
  });

  return Response.json({
    success: true,
    message: "Exam created",
    exam
  });
}

/* ================= DELETE ================= */
export async function DELETE(req) {
  const user = verifyToken(req);

  if (!user || user.role !== "admin") {
    return Response.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  await connectDB();

  const { id } = await req.json();
  await Exam.findByIdAndDelete(id);

  return Response.json({
    success: true,
    message: "Exam deleted"
  });
}

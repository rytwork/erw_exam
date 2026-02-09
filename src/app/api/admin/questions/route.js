import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";
import Question from "@/models/Question";

/* ================= GET ================= */
export async function GET(req) {

  const user = verifyToken(req);

  if (!user || user.role !== "admin") {
    return Response.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  await connectDB();

  const { searchParams } = new URL(req.url);
  const categoryId = searchParams.get("categoryId");

  const filter = categoryId ? { categoryId } : {};

  const questions = await Question.find(filter)
    .sort({ createdAt: -1 });

  return Response.json(questions);
}

/* ================= POST ================= */
export async function POST(req) {

  const user = verifyToken(req);

  if (!user || user.role !== "admin") {
    return Response.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  await connectDB();

  const {
    question,
    options,
    correctAnswer,
    categoryId
  } = await req.json();

  if (
    !question ||
    !options ||
    options.length !== 4 ||
    !categoryId
  ) {
    return Response.json(
      { success: false, message: "Invalid data" },
      { status: 400 }
    );
  }

  await Question.create({
    question,
    options,
    correctAnswer,
    categoryId
  });

  return Response.json({
    success: true,
    message: "Question added"
  });
}

/* ================= PUT ================= */
export async function PUT(req) {

  const user = verifyToken(req);

  if (!user || user.role !== "admin") {
    return Response.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  await connectDB();

  const {
    id,
    question,
    options,
    correctAnswer,
    categoryId
  } = await req.json();

  await Question.findOneAndUpdate(
    { _id: id, categoryId },
    {
      question,
      options,
      correctAnswer
    }
  );

  return Response.json({
    success: true,
    message: "Question updated"
  });
}

/* ================= DELETE ================= */
export async function DELETE(req) {

  const user = verifyToken(req);

  if (!user || user.role !== "admin") {
    return Response.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  await connectDB();

  const { id, categoryId } = await req.json();

  await Question.findOneAndDelete({
    _id: id,
    categoryId
  });

  return Response.json({
    success: true,
    message: "Question deleted"
  });
}

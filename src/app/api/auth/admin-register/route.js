import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    await connectDB();

    const { name, email, password, secret } = await req.json();

    // Extra Security
    if (secret !== "ERW@ADMIN") {
      return Response.json(
        { success: false, message: "Unauthorized" },
        { status: 403 }
      );
    }

    if (!name || !email || !password) {
      return Response.json(
        { success: false, message: "All fields required" },
        { status: 400 }
      );
    }

    const exist = await User.findOne({ email });

    if (exist) {
      return Response.json(
        { success: false, message: "Email already exists" },
        { status: 409 }
      );
    }

    const hash = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hash,
      role: "admin"
    });

    return Response.json({
      success: true,
      message: "Admin registered successfully"
    });

  } catch (err) {
    console.error(err);

    return Response.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}

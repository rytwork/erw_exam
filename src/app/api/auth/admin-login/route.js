import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req) {
  try {
    await connectDB();

    const { email, password } = await req.json();

    // Validation
    if (!email || !password) {
      return Response.json(
        { success: false, message: "Email and password required" },
        { status: 400 }
      );
    }

    // Find user
    const user = await User.findOne({ email });

    if (!user) {
      return Response.json(
        { success: false, message: "Account not found" },
        { status: 404 }
      );
    }

    // Allow only admin (for now)
    if (user.role !== "admin") {
      return Response.json(
        { success: false, message: "Only admin can login here" },
        { status: 403 }
      );
    }

    // Compare password
    const valid = await bcrypt.compare(password, user.password);

    if (!valid) {
      return Response.json(
        { success: false, message: "Incorrect password" },
        { status: 401 }
      );
    }

    // Generate JWT
    const token = jwt.sign(
      {
        userId: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
    return Response.json({
      success: true,
      message: "Login successful",
      token,
      role: user.role
    });

  } catch (error) {
    console.error("Login Error:", error);

    return Response.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}

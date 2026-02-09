import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/auth";

import Category from "@/models/Category";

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

    const categories = await Category.find()
        .sort({ createdAt: -1 });

    return Response.json(categories);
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

    const { name, thumbnailUrl } =
        await req.json();

    if (!name || !thumbnailUrl) {
        return Response.json(
            { success: false, message: "All fields required" },
            { status: 400 }
        );
    }

    await Category.create({
        name,
        thumbnailUrl
    });

    return Response.json({
        success: true,
        message: "Category added"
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

    const { id, name, thumbnailUrl } =
        await req.json();

    await Category.findByIdAndUpdate(id, {
        name,
        thumbnailUrl
    });

    return Response.json({
        success: true,
        message: "Category updated"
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

    const { id } = await req.json();

    await Category.findByIdAndDelete(id);

    return Response.json({
        success: true,
        message: "Category deleted"
    });
}

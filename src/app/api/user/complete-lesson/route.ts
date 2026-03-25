import { NextResponse } from "next/server";
export const runtime = "nodejs";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";
import dbConnect from "@/lib/mongoose";
import User from "@/models/User";

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const payload = verifyToken(token);
    if (!payload?.userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { lessonId } = await req.json();
    if (!lessonId || typeof lessonId !== "string") {
      return NextResponse.json({ error: "lessonId is required" }, { status: 400 });
    }

    await dbConnect();
    const user = await User.findById(payload.userId);
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    const completed: string[] = JSON.parse(user.completedLessons || "[]");
    if (!completed.includes(lessonId)) {
      completed.push(lessonId);
      user.completedLessons = JSON.stringify(completed);
      user.totalXP = (user.totalXP || 0) + 50;
      await user.save();
    }

    return NextResponse.json({
      completedLessons: JSON.parse(user.completedLessons || "[]"),
      totalXP: user.totalXP,
      streak: user.streak,
    });
  } catch {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

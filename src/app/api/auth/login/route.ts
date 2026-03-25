import { NextResponse } from "next/server";
import { comparePasswords, signToken } from "@/lib/auth";
import dbConnect from "@/lib/mongoose";
import User from "@/models/User";
export const runtime = 'nodejs';

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Unknown error";
}

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();
    const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

    if (!normalizedEmail || !password) {
      return NextResponse.json({ error: "Missing email or password" }, { status: 400 });
    }

    await dbConnect();
    const user = await User.findOne({ email: normalizedEmail });

    if (!user || !(await comparePasswords(password, user.password))) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const token = signToken({ userId: user._id.toString(), email: user.email });

    const response = NextResponse.json({
      message: "Login successful",
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        totalXP: user.totalXP ?? 0,
        streak: user.streak ?? 0,
        completedLessons: user.completedLessons ?? "[]",
        bookmarks: user.bookmarks ?? [],
        profileSettings: user.profileSettings ?? "{}",
      },
    });

    // Set HTTP-only cookie
    response.cookies.set({
      name: "token",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: "/",
    });

    return response;
  } catch (error: unknown) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Internal Server Error", details: getErrorMessage(error) },
      { status: 500 }
    );
  }
}

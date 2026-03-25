import { NextResponse } from "next/server";
export const runtime = 'nodejs';
import { hashPassword } from "@/lib/auth";
import dbConnect from "@/lib/mongoose";
import User from "@/models/User";

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Unknown error";
}

function getErrorStack(error: unknown): string | undefined {
  return error instanceof Error ? error.stack : undefined;
}

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();
    const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

    if (!normalizedEmail || !password) {
      return NextResponse.json({ error: "Missing email or password" }, { status: 400 });
    }

    await dbConnect();
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 });
    }

    const hashedPassword = await hashPassword(password);

    const user = await User.create({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      completedLessons: "[]",
      bookmarks: [],
      profileSettings: JSON.stringify({
        showHints: true,
        quizMode: true,
        autoPlayVisualizer: false,
        preferredCategory: "all",
      }),
    });

    return NextResponse.json({
      message: "User registered successfully",
      user: { id: user.id, name: user.name, email: user.email },
    });
  } catch (error: unknown) {
    console.error("Registration error details:", {
      message: getErrorMessage(error),
      stack: getErrorStack(error),
    });
    return NextResponse.json({ 
      error: "Internal Server Error", 
      details: getErrorMessage(error),
      stack: process.env.NODE_ENV === 'development' ? getErrorStack(error) : undefined
    }, { status: 500 });
  }
}

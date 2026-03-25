import { NextResponse } from "next/server";
export const runtime = "nodejs";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";
import dbConnect from "@/lib/mongoose";
import User from "@/models/User";

async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) return null;
  const payload = verifyToken(token);
  if (!payload?.userId) return null;
  await dbConnect();
  return User.findById(payload.userId);
}

export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    return NextResponse.json({ bookmarks: user.bookmarks ?? [] });
  } catch (error) {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { algorithmId } = await req.json();
    if (!algorithmId || typeof algorithmId !== "string") {
      return NextResponse.json({ error: "algorithmId is required" }, { status: 400 });
    }
    const existing = new Set<string>(user.bookmarks ?? []);
    if (existing.has(algorithmId)) existing.delete(algorithmId);
    else existing.add(algorithmId);
    user.bookmarks = Array.from(existing);
    await user.save();
    return NextResponse.json({ bookmarks: user.bookmarks });
  } catch {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

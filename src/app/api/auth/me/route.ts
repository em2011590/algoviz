import { NextResponse } from "next/server";
export const runtime = 'nodejs';
import { verifyToken } from "@/lib/auth";
import dbConnect from "@/lib/mongoose";
import User from "@/models/User";
import { cookies } from "next/headers";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json({ user: null });
    }

    const payload = verifyToken(token);
    if (!payload?.userId) {
      return NextResponse.json({ user: null });
    }

    await dbConnect();
    const userDoc = await User.findById(payload.userId).select("-password");

    if (!userDoc) {
      return NextResponse.json({ user: null });
    }

    const user = {
      id: userDoc._id.toString(),
      name: userDoc.name,
      email: userDoc.email,
      totalXP: userDoc.totalXP,
      streak: userDoc.streak,
      completedLessons: userDoc.completedLessons,
      bookmarks: userDoc.bookmarks ?? [],
      profileSettings: userDoc.profileSettings ?? "{}",
    };

    return NextResponse.json({ user });
  } catch (error) {
    return NextResponse.json({ user: null });
  }
}

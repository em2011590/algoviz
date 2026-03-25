import { NextResponse } from "next/server";
export const runtime = "nodejs";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";
import dbConnect from "@/lib/mongoose";
import User from "@/models/User";

async function getUserFromCookie() {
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
    const user = await getUserFromCookie();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    return NextResponse.json({ profileSettings: user.profileSettings ?? "{}" });
  } catch {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const user = await getUserFromCookie();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { profileSettings } = await req.json();
    if (!profileSettings || typeof profileSettings !== "object") {
      return NextResponse.json({ error: "profileSettings object is required" }, { status: 400 });
    }
    user.profileSettings = JSON.stringify(profileSettings);
    await user.save();
    return NextResponse.json({ profileSettings: user.profileSettings });
  } catch {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

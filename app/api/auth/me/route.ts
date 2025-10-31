import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { connectDB } from "@/server/db";
import { User } from "@/server/models/User";

export async function GET() {
  try {
    await connectDB();

    // Get token from cookies
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { message: "Authorization token missing." },
        { status: 401 }
      );
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: string };
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return NextResponse.json(
        { message: "User not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "User fetched successfully.", user },
      { status: 200 }
    );
  } catch (error) {
    console.error("Auth check failed:", error);
    return NextResponse.json(
      { message: "Invalid or expired token." },
      { status: 401 }
    );
  }
}

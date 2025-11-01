import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { connectDB } from "@/server/db";
import { User } from "@/server/models/User";
import { Chat } from "@/server/models/Chat";

// Fetch all users for the authenticated user
export async function GET(request: Request) {
  try {
    await connectDB();

    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { message: "Authorization token missing." },
        { status: 401 }
      );
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: string };
    const userId = decoded.id;

    // Find all chats the user is a part of
    const existingChats = await Chat.find({ users: userId }).select("users");

    // Fetch all user IDs already in chat with user
    const existingUserIds = new Set<string>();
    for (const chat of existingChats) {
      chat.users.forEach((u: string) => {
        if (u.toString() !== userId.toString()) {
          existingUserIds.add(u.toString());
        }
      });
    }

    // Fetch all users except the current user and already chatted users
    const users = await User.find({
      _id: { $nin: [userId, ...Array.from(existingUserIds)] },
    }).select("name email avatar status");

    return NextResponse.json({ success: true, users }, { status: 200 });
  } catch (error) {
    console.error("Error fetching users:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch users", error: (error as Error).message },
      { status: 500 }
    );
  }
}
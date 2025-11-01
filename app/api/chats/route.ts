import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { connectDB } from "@/server/db";
import { Chat } from "@/server/models/Chat";
import { User } from "@/server/models/User";

// Fetch all chats for the authenticated user
export async function GET(request: NextRequest) {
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
    const userId = decoded.id;

    // Fetch chats where the user is a participant
    const chats = await Chat.find({ participants: userId })
      .populate("users", "name email avatar status")
      .populate("lastMessage")
      .sort({ updatedAt: -1 });

    return NextResponse.json({ success: true, chats }, { status: 200 });
  } catch (error) {
    console.error("Error fetching chats:", error);
    return NextResponse.json(
      { message: "Failed to fetch chats." },
      { status: 400 }
    );
  }
}

// Create a new chat
export async function POST(request: NextRequest) {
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

    const { userIds, type, groupName } = await request.json();

    if (!Array.isArray(userIds) || userIds.length === 0) {
      return NextResponse.json(
        { message: "No users provided." },
        { status: 400 }
      );
    }

    const users = [...new Set([userId, ...userIds])]; // Ensure unique users

    if (type === "direct" && users.length === 2) {
      const existingChat = await Chat.findOne({
        type: "direct",
        participants: { $all: users, $size: 2 },
      });

      if (existingChat) {
        return NextResponse.json(
          { success: true, chat: existingChat },
          { status: 200 }
        );
      }
    }

    const chat = await Chat.create({
      type,
      groupName: type === "group" ? groupName : undefined,
      users,
    });

    await User.updateMany(
      { _id: { $in: users } },
      { $push: { chats: chat._id } }
    );

    return NextResponse.json({ success: true, chat }, { status: 201 });
  } catch (error) {
    console.error("Error creating chat:", error);
    return NextResponse.json(
      { success: false, message: "Failed to create chat." },
      { status: 400 }
    );
  }
}

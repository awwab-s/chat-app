import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { connectDB } from "@/server/db";
import { Chat } from "@/server/models/Chat";
import { Message } from "@/server/models/Message";


export async function GET(
  request: NextRequest,
  { params }: { params: { chatId: string } }
) {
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

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: string };
    const userId = decoded.id;

    const chat = await Chat.findOne({
      _id: params.chatId,
      members: userId,
    })
      .populate("members", "name email avatar status")
      .populate("lastMessage");

    if (!chat) {
      return NextResponse.json({ message: "Chat not found." }, { status: 404 });
    }

    const messages = await Message.find({ chat: chat._id })
      .populate("senderId", "name avatar")
      .sort({ createdAt: 1 });
    
    return NextResponse.json(
      { success: true, chat, messages },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching chat details:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch chat details." },
      { status: 400 }
    );
  }
}

// export async function DELETE(
//   request: NextRequest,
//   { params }: { params: { chatId: string } }
// ) {
//   try {
//     await connectDB();

//     const cookieStore = await cookies();
//     const token = cookieStore.get("token")?.value;

//     if (!token) {
//       return NextResponse.json(
//         { message: "Authorization token missing." },
//         { status: 401 }
//       );
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { id: string };
//     const userId = decoded.id;

//     const chat = await Chat.findOneAndDelete({
//       _id: params.chatId,
//       members: userId,
//     });

//     if (!chat) {
//       return NextResponse.json({ message: "Chat not found." }, { status: 404 });
//     }

//     return NextResponse.json({ success: true }, { status: 200 });
//   } catch (error) {
//     console.error("Error deleting chat:", error);
//     return NextResponse.json(
//       { success: false, message: "Failed to delete chat." },
//       { status: 400 }
//     );
//   }
// }
import { NextResponse } from "next/server";
import { connectDB } from "@/server/db";
import { User } from "@/server/models/User";

export async function GET() {
  try {
    await connectDB();
    const users = await User.find().limit(5);

    return NextResponse.json({ success: true, users });
  } catch (error) {
    console.error("Error fetching users:", error);
    
    return NextResponse.json({ 
      success: false, 
      message: "Failed to fetch users", 
      error: (error as Error).message 
    });
  }
}
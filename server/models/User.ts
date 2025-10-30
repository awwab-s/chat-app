import { Schema, model, models, Document, Types } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  bio?: string;
  avatar?: string;
  status?: "online" | "offline";
  chats: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true, select: false }, // hashed password
  bio: { type: String, default: "" },
  avatar: { type: String, default: "" },
  status: { type: String, enum: ["online", "offline"], default: "offline" },
  chats: [{ type: Schema.Types.ObjectId, ref: "Chat" }],

}, { timestamps: true });

// Prevent model overwrite upon initial compile
export const User = models.User || model<IUser>("User", UserSchema);
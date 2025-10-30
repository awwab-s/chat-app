import { Schema, model, models, Document, Types } from "mongoose";

export interface IChat extends Document {
  type: "direct" | "group";
  groupName?: string;
  members: Types.ObjectId[];
  lastMessage?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ChatSchema = new Schema<IChat>({
  type: { type: String, enum: ["direct", "group"], required: true },
  groupName: { type: String },
  members: [{ type: Schema.Types.ObjectId, ref: "User", required: true }],
  lastMessage: { type: Schema.Types.ObjectId, ref: "Message" },
}, { timestamps: true });

// Useful indexing so chat loads faster
ChatSchema.index({ updatedAt: -1 });

// Prevent model overwrite upon initial compile
export const Chat = models.Chat || model<IChat>("Chat", ChatSchema);
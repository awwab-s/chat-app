import { Schema, model, models, Document, Types } from "mongoose";

export interface IMessage extends Document {
  chatId: Types.ObjectId;
  senderId: Types.ObjectId;
  content?: string;
  imageURL?: string;
  audioURL?: string;
  readBy: Types.ObjectId[];
  createdAt: Date;
}

const MessageSchema = new Schema<IMessage>({
  chatId: { type: Schema.Types.ObjectId, ref: "Chat", required: true },
  senderId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  content: { type: String },
  imageURL: { type: String },
  audioURL: { type: String },
  readBy: [{ type: Schema.Types.ObjectId, ref: "User" }],
}, { timestamps: true });

//Efficient pagination & scroll
MessageSchema.index({ chatId: 1, createdAt: -1 });

// Prevent model overwrite upon initial compile
export const Message = models.Message || model<IMessage>("Message", MessageSchema);
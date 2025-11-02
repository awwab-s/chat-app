export interface UserType {
  _id: string;
  name: string;
  email: string;
  bio?: string;
  avatar?: string;
  status?: "online" | "offline";
  chats: string[];         
  createdAt: string;
  updatedAt: string;
}

export interface ChatType {
  _id: string;
  type: "direct" | "group";
  groupName?: string;
  users: UserType[];
  lastMessage?: MessageType;
  createdAt: string;
  updatedAt: string;
}

export interface MessageType {
  _id: string;
  chatId: string;
  senderId: string;
  text?: string;
  imageURL?: string;
  audioURL?: string;
  readBy: string[];
  createdAt: string;
  updatedAt: string;
}
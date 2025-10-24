export interface User {
  id: string
  name: string
  avatar: string
  bio: string
  isOnline: boolean
  unreadCount: number
}

export interface Message {
  id: string
  senderId: string
  text: string
  timestamp: Date
  type: "text" | "image" | "voice"
  caption?: string
}

export const MOCK_USERS: User[] = [
  {
    id: "1",
    name: "Sarah Anderson",
    avatar: "/professional-woman-designer.jpg",
    bio: "Product Designer | Coffee enthusiast ☕",
    isOnline: true,
    unreadCount: 0,
  },
  {
    id: "2",
    name: "Alex Chen",
    avatar: "/professional-man-engineer.jpg",
    bio: "Software Engineer | Open source lover",
    isOnline: true,
    unreadCount: 2,
  },
  {
    id: "3",
    name: "Emma Wilson",
    avatar: "/diverse-woman-smiling.jpg",
    bio: "Marketing Manager | Always learning",
    isOnline: false,
    unreadCount: 0,
  },
  {
    id: "4",
    name: "James Rodriguez",
    avatar: "/casual-man-developer.jpg",
    bio: "Freelance Developer | Tech blogger",
    isOnline: true,
    unreadCount: 1,
  },
  {
    id: "5",
    name: "Lisa Park",
    avatar: "/creative-woman-researcher.jpg",
    bio: "UX Researcher | Design thinking advocate",
    isOnline: false,
    unreadCount: 0,
  },
  {
    id: "6",
    name: "Michael Torres",
    avatar: "/professional-man-manager.jpg",
    bio: "Product Manager | Startup enthusiast",
    isOnline: true,
    unreadCount: 3,
  },
  {
    id: "7",
    name: "Jessica Lee",
    avatar: "/professional-woman-analyst.jpg",
    bio: "Data Analyst | Visualization expert",
    isOnline: true,
    unreadCount: 0,
  },
  {
    id: "8",
    name: "Wissal Gigachadette",
    avatar: "/wissal.png",
    bio: "Yapping, giggling, and clowning 🤡\nSTATISTICS UGH",
    isOnline: true,
    unreadCount: 1,
  },
]

export const MOCK_MESSAGES: Message[] = [
  {
    id: "1",
    senderId: "1",
    text: "Hey! How are you doing?",
    timestamp: new Date(Date.now() - 3600000),
    type: "text",
  },
  {
    id: "2",
    senderId: "current",
    text: "I am doing great! Just finished the design mockups",
    timestamp: new Date(Date.now() - 3500000),
    type: "text",
  },
  {
    id: "3",
    senderId: "1",
    text: "/chat-image-1.jpg",
    timestamp: new Date(Date.now() - 3400000),
    type: "image",
    caption: "Check out the new office setup!",
  },
  {
    id: "4",
    senderId: "current",
    text: "Wow, that looks amazing! Love the workspace",
    timestamp: new Date(Date.now() - 3300000),
    type: "text",
  },
  {
    id: "5",
    senderId: "1",
    text: "voice-message-1",
    timestamp: new Date(Date.now() - 3200000),
    type: "voice",
    caption: "Thanks! Let me know what you think about the design",
  },
  {
    id: "6",
    senderId: "current",
    text: "/chat-image-2.jpg",
    timestamp: new Date(Date.now() - 3100000),
    type: "image",
    caption: "Took this photo during my weekend trip",
  },
  {
    id: "7",
    senderId: "1",
    text: "That's absolutely beautiful! Where was this taken?",
    timestamp: new Date(Date.now() - 3000000),
    type: "text",
  },
  {
    id: "8",
    senderId: "current",
    text: "voice-message-2",
    timestamp: new Date(Date.now() - 2900000),
    type: "voice",
    caption: "It was taken at the mountain peak near the city",
  },
]

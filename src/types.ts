export type UserRole = "client" | "agent" | "admin";

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  createdAt: string;
  phoneNumber?: string;
  state?: string;
}

export type RequestStatus = "Pending" | "In Progress" | "Approved" | "Completed";

export interface ServiceRequest {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  mobile: string;
  state: string;
  service: string;
  createdAt: string;
  status: RequestStatus;
  notes?: string;
}

export type CallbackStatus = "Pending" | "Resolved";

export interface CallbackSubmission {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  status: CallbackStatus;
  createdAt: string;
}

export type CallbackRequest = CallbackSubmission;

export interface Testimonial {
  id: string;
  name: string;
  review: string;
  rating: number; // 1-5 stars
  createdAt: string;
  approved: boolean;
}

export type ChatStatus = "Unassigned" | "Active" | "Closed";

export interface ChatSession {
  id: string; // The client's uid
  userName: string;
  userEmail: string;
  createdAt: string;
  lastMessage: string;
  lastMessageTime: string;
  status: ChatStatus;
  agentId?: string;
  agentName?: string;
}

export interface ChatMessage {
  id: string;
  chatId: string;
  sender: "client" | "agent";
  senderName: string;
  text: string;
  createdAt: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

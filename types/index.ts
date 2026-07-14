export type MessageRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  conversation_id: string;
  role: MessageRole;
  content: string;
  created_at: string;
}

export interface Conversation {
  id: string;
  user_id: string;
  title: string;
  created_at: string;
  updated_at: string;
}

export interface MemoryFact {
  id: string;
  user_id: string;
  memory_key: string;
  memory_value: string;
  confidence: number;
  updated_at: string;
}

export interface Profile {
  id: string;
  name: string | null;
  email: string;
  company: string | null;
  industry: string | null;
  created_at: string;
}

export interface Lead {
  id: string;
  user_id: string | null;
  name: string | null;
  email: string | null;
  company: string | null;
  interested_service: string | null;
  budget: string | null;
  timeline: string | null;
  notes: string | null;
  status: "new" | "contacted" | "proposal_sent" | "closed";
  created_at: string;
}

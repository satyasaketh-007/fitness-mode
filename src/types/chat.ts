export type ChatRole = 'user' | 'assistant';

export interface ChatMessage {
  id: string;
  role: ChatRole;
  text: string;
  createdAt: string;
  liked?: boolean;
  disliked?: boolean;
}

export type AIResponseStatus = 'idle' | 'loading' | 'error';

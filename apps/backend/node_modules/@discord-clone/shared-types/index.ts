export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  status: 'online' | 'offline' | 'idle' | 'dnd';
}

export interface Group {
  id: string;
  name: string;
  ownerId: string;
  members: string[]; // User IDs
  createdAt: string;
}

export interface Message {
  id: string;
  groupId: string;
  senderId: string;
  senderName: string;
  content: string;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  expiresIn: number; // Seconds
}

export interface SocketEvents {
  // Server to Client
  'new_message': (message: Message) => void;
  'group_update': (group: Group) => void;

  // Client to Server
  'join_group': (groupId: string) => void;
  'send_message': (data: { groupId: string; content: string }) => void;
}


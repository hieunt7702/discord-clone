export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  status: 'online' | 'offline' | 'idle' | 'dnd';
}

export interface Server {
  id: string;
  name: string;
  icon?: string;
  ownerId: string;
  members: string[]; // User IDs
}

export interface Channel {
  id: string;
  serverId: string;
  name: string;
  type: 'text' | 'voice';
}

export interface Message {
  id: string;
  channelId: string;
  serverId?: string;
  senderId: string;
  senderName: string;
  content: string;
  type: 'text' | 'image' | 'voice';
  fileUrl?: string;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface SocketEvents {
  // Server to Client
  'message:new': (message: Message) => void;
  'user:status': (data: { userId: string; status: User['status'] }) => void;
  'user:typing': (data: { userId: string; channelId: string; username: string }) => void;
  
  // Client to Server
  'message:send': (data: { channelId: string; content: string; type: Message['type']; fileUrl?: string }) => void;
  'channel:join': (channelId: string) => void;
  'channel:leave': (channelId: string) => void;
  'typing:start': (channelId: string) => void;
}

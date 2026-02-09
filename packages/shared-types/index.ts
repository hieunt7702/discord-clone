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
  ownerId: string;
  members: string[]; // User IDs
  channels: string[]; // Channel IDs
  createdAt: string;
}

export interface Channel {
  id: string;
  serverId: string;
  name: string;
  type: 'text' | 'voice';
  createdAt: string;
}

export interface Message {
  id: string;
  channelId: string;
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
  'server_update': (server: Server) => void;
  'channel_update': (channel: Channel) => void;
  'member_added': (data: { serverId: string; server: Server }) => void;

  // Client to Server
  'join_server': (serverId: string) => void;
  'join_channel': (channelId: string) => void;
  'send_message': (data: { channelId: string; content: string }) => void;
}


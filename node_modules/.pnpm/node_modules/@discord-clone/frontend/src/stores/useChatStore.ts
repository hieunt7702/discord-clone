import { create } from 'zustand';
import { Message, Server, Channel } from '@discord-clone/shared-types';

interface ChatState {
    servers: Server[];
    currentServer: Server | null;
    channels: Channel[];
    currentChannel: Channel | null;
    messages: Message[];
    setServers: (servers: Server[]) => void;
    setCurrentServer: (server: Server) => void;
    setChannels: (channels: Channel[]) => void;
    setCurrentChannel: (channel: Channel) => void;
    addMessage: (message: Message) => void;
    setMessages: (messages: Message[]) => void;
}

export const useChatStore = create<ChatState>((set) => ({
    servers: [],
    currentServer: null,
    channels: [],
    currentChannel: null,
    messages: [],
    setServers: (servers) => set({ servers }),
    setCurrentServer: (server) => set({ currentServer: server }),
    setChannels: (channels) => set({ channels }),
    setCurrentChannel: (channel) => set({ currentChannel: channel }),
    addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
    setMessages: (messages) => set({ messages }),
}));

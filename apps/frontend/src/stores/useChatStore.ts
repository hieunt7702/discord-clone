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
    updateServer: (server: Server) => void;
    addServer: (server: Server) => void;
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
    updateServer: (updatedServer) => set((state) => ({
        servers: state.servers.map(s =>
            (s.id === updatedServer.id || (s as any)._id === (updatedServer as any)._id)
                ? updatedServer
                : s
        ),
        currentServer: (state.currentServer?.id === updatedServer.id || (state.currentServer as any)?._id === (updatedServer as any)._id)
            ? updatedServer
            : state.currentServer
    })),
    addServer: (server) => set((state) => {
        const sid = server.id || (server as any)._id;
        const exists = state.servers.some(s => (s.id === sid || (s as any)._id === sid));
        if (exists) return state;
        return { servers: [...state.servers, server] };
    }),
}));

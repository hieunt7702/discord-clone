import { create } from 'zustand';
import { User } from '@discord-clone/shared-types';

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    login: (user: User, token: string) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: {
        id: 'u1',
        username: 'DemoUser',
        email: 'demo@example.com',
        status: 'online',
    }, // Initial mock user
    token: 'mock-token',
    isAuthenticated: true,
    login: (user, token) => set({ user, token, isAuthenticated: true }),
    logout: () => set({ user: null, token: null, isAuthenticated: false }),
}));

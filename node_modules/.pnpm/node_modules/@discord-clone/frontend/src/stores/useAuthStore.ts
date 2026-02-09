import { create } from 'zustand';
import { User } from '@discord-clone/shared-types';

interface AuthState {
    user: User | null;
    token: string | null;
    expiresAt: number | null;
    isAuthenticated: boolean;
    login: (user: User, token: string, expiresIn: number) => void;
    logout: () => void;
    hydrate: () => void;
}

let logoutTimer: any = null;

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    token: null,
    expiresAt: null,
    isAuthenticated: false,

    login: (user, token, expiresIn) => {
        const expiresAt = Date.now() + expiresIn * 1000;
        set({ user, token, expiresAt, isAuthenticated: true });
        localStorage.setItem('auth', JSON.stringify({ user, token, expiresAt }));

        if (logoutTimer) clearTimeout(logoutTimer);
        logoutTimer = setTimeout(() => {
            get().logout();
        }, expiresIn * 1000);
    },

    logout: () => {
        set({ user: null, token: null, expiresAt: null, isAuthenticated: false });
        localStorage.removeItem('auth');
        if (logoutTimer) clearTimeout(logoutTimer);
    },

    hydrate: () => {
        const stored = localStorage.getItem('auth');
        if (stored) {
            const { user, token, expiresAt } = JSON.parse(stored);
            const remaining = expiresAt - Date.now();

            if (remaining > 0) {
                set({ user, token, expiresAt, isAuthenticated: true });
                if (logoutTimer) clearTimeout(logoutTimer);
                logoutTimer = setTimeout(() => {
                    get().logout();
                }, remaining);
            } else {
                localStorage.removeItem('auth');
            }
        }
    }
}));

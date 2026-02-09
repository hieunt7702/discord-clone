import { io, Socket } from 'socket.io-client';
import { SocketEvents } from '@discord-clone/shared-types';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5050';

class SocketService {
    public socket: Socket | null = null;

    connect(token: string) {
        this.socket = io(SOCKET_URL, {
            auth: { token },
        });

        this.socket.on('connect', () => {
            console.log('Connected to socket server');
        });

        this.socket.on('disconnect', () => {
            console.log('Disconnected from socket server');
        });
    }

    disconnect() {
        if (this.socket) {
            this.socket.disconnect();
            this.socket = null;
        }
    }

    emit<K extends keyof SocketEvents>(event: K, ...args: Parameters<SocketEvents[K]>) {
        if (this.socket) {
            this.socket.emit(event as string, ...args);
        }
    }

    on<K extends keyof SocketEvents>(event: K, callback: SocketEvents[K]) {
        if (this.socket) {
            this.socket.on(event as string, callback as any);
        }
    }

    off<K extends keyof SocketEvents>(event: K, callback: SocketEvents[K]) {
        if (this.socket) {
            this.socket.off(event as string, callback as any);
        }
    }
}

export const socketService = new SocketService();

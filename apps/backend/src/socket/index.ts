import { Server, Socket } from 'socket.io';
import { Message, SocketEvents } from '@discord-clone/shared-types';

export const setupSocketHandlers = (io: Server) => {
    io.on('connection', (socket: Socket) => {
        console.log('User connected:', socket.id);

        socket.on('channel:join', (channelId: string) => {
            socket.join(`channel:${channelId}`);
            console.log(`User ${socket.id} joined channel ${channelId}`);
        });

        socket.on('channel:leave', (channelId: string) => {
            socket.leave(`channel:${channelId}`);
            console.log(`User ${socket.id} left channel ${channelId}`);
        });

        socket.on('message:send', (data) => {
            const newMessage: Message = {
                id: Math.random().toString(36).substr(2, 9),
                channelId: data.channelId,
                senderId: 'mock-user-id', // TODO: Get from socket auth
                senderName: 'User',
                content: data.content,
                type: data.type,
                fileUrl: data.fileUrl,
                createdAt: new Date().toISOString(),
            };

            io.to(`channel:${data.channelId}`).emit('message:new', newMessage);
        });

        socket.on('typing:start', (channelId: string) => {
            socket.to(`channel:${channelId}`).emit('user:typing', {
                userId: 'mock-user-id',
                channelId,
                username: 'User',
            });
        });

        socket.on('disconnect', () => {
            console.log('User disconnected:', socket.id);
        });
    });
};

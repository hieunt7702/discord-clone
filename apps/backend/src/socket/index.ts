import { Server, Socket } from 'socket.io';
import { Message, SocketEvents } from '@discord-clone/shared-types';
import { verifyToken } from '@utils/auth';
import MessageModel from '@models/Message';
import UserModel from '@models/User';

export const setupSocketHandlers = (io: Server) => {
    // Authentication Middleware for Socket.IO
    io.use((socket, next) => {
        const token = socket.handshake.auth.token;
        if (!token) return next(new Error('Authentication error'));

        const decoded = verifyToken(token);
        if (!decoded) return next(new Error('Authentication error'));

        (socket as any).user = decoded;
        next();
    });

    io.on('connection', (socket: Socket) => {
        const user = (socket as any).user;
        console.log('User connected:', user.userId);

        // Join personal user room to receive private notifications
        socket.join(`user:${user.userId}`);

        socket.on('join_server', (serverId: string) => {
            socket.join(`server:${serverId}`);
            console.log(`User ${user.userId} joined server ${serverId}`);
        });

        socket.on('join_channel', (channelId: string) => {
            socket.join(`channel:${channelId}`);
            console.log(`User ${user.userId} joined channel ${channelId}`);
        });

        socket.on('send_message', async (data: { channelId: string; content: string }) => {
            try {
                const dbUser = await UserModel.findById(user.userId);
                const newMessage = await MessageModel.create({
                    channelId: data.channelId,
                    senderId: user.userId,
                    content: data.content,
                });

                const messageDto: Message = {
                    id: newMessage._id.toString(),
                    channelId: data.channelId,
                    senderId: user.userId,
                    senderName: dbUser?.username || 'Unknown',
                    content: data.content,
                    createdAt: newMessage.createdAt.toISOString(),
                };

                console.log(`Emitting new_message to channel:${data.channelId}`, messageDto);
                io.to(`channel:${data.channelId}`).emit('new_message', messageDto);
            } catch (err) {
                console.error('Socket message error:', err);
            }
        });

        socket.on('disconnect', () => {
            console.log('User disconnected:', user.userId);
        });
    });
};

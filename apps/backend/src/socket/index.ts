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

        socket.on('join_group', (groupId: string) => {
            socket.join(`group:${groupId}`);
            console.log(`User ${user.userId} joined group ${groupId}`);
        });

        socket.on('send_message', async (data) => {
            try {
                const dbUser = await UserModel.findById(user.userId);
                const newMessage = await MessageModel.create({
                    groupId: data.groupId,
                    senderId: user.userId,
                    content: data.content,
                });

                const messageDto: Message = {
                    id: newMessage._id.toString(),
                    groupId: data.groupId,
                    senderId: user.userId,
                    senderName: dbUser?.username || 'Unknown',
                    content: data.content,
                    createdAt: newMessage.createdAt.toISOString(),
                };

                io.to(`group:${data.groupId}`).emit('new_message', messageDto);
            } catch (err) {
                console.error('Socket message error:', err);
            }
        });

        socket.on('disconnect', () => {
            console.log('User disconnected:', user.userId);
        });
    });
};

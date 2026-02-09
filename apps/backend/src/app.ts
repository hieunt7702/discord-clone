import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import passport from 'passport';
import '@config/passport';
import { setupSocketHandlers } from '@socket/index';
import authRoutes from '@modules/auth/auth.routes';
import userRoutes from '@modules/auth/user.routes';
import channelRoutes from '@modules/groups/channel.routes';
import inviteRoutes from '@modules/groups/invite.routes';
import groupRoutes from '@modules/groups/group.routes';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST'],
    },
});

app.set('io', io);

app.use(cors());
app.use(express.json());
app.use(passport.initialize());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/channels', channelRoutes);
app.use('/api/invites', inviteRoutes);
app.use('/api/groups', groupRoutes);

app.get('/', (req, res) => {
    res.send('Discord Clone API');
});

// Socket handlers
setupSocketHandlers(io);

const PORT = parseInt(process.env.PORT || '5050');
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/discord-clone';

mongoose
    .connect(MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB');
        server.listen(PORT, '0.0.0.0', () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('MongoDB connection error:', err);
    });

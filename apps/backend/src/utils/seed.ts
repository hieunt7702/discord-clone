import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from '@models/User';
import Server from '@models/Server';
import Channel from '@models/Channel';
import Message from '@models/Message';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/discord-clone';

const seedDatabase = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB for seeding...');

        // Clear existing data
        await User.deleteMany({});
        await Server.deleteMany({});
        await Channel.deleteMany({});
        await Message.deleteMany({});
        console.log('Cleared existing data.');

        // 1. Create Users
        const passwordHash = await bcrypt.hash('password123', 10);

        const users = await User.create([
            {
                username: 'alice',
                email: 'alice@example.com',
                passwordHash,
                status: 'online',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice'
            },
            {
                username: 'bob',
                email: 'bob@example.com',
                passwordHash,
                status: 'idle',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob'
            },
            {
                username: 'charlie',
                email: 'charlie@example.com',
                passwordHash,
                status: 'offline',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Charlie'
            }
        ]);
        console.log(`Created ${users.length} users.`);

        // 2. Create a Server
        const server = await Server.create({
            name: 'Community Hub',
            ownerId: users[0]._id,
            members: users.map(u => u._id),
            icon: 'https://api.dicebear.com/7.x/initials/svg?seed=CH'
        });
        console.log(`Created server: ${server.name}`);

        // 3. Create Channels
        const channels = await Channel.create([
            { name: 'general', serverId: server._id, type: 'text' },
            { name: 'announcements', serverId: server._id, type: 'text' },
            { name: 'voice-chat', serverId: server._id, type: 'voice' }
        ]);
        console.log(`Created ${channels.length} channels.`);

        // 4. Create initial Messages
        await Message.create([
            {
                channelId: channels[0]._id,
                senderId: users[0]._id,
                content: 'Welcome to our new server!',
                type: 'text'
            },
            {
                channelId: channels[0]._id,
                senderId: users[1]._id,
                content: 'Thanks Alice! Happy to be here.',
                type: 'text'
            }
        ]);
        console.log('Created initial messages.');

        console.log('Database seeding completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();

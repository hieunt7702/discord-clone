import { Router } from 'express';
import Server from '@models/Server';
import Channel from '@models/Channel';
import { authMiddleware } from '@middlewares/auth';

const router = Router();

router.use(authMiddleware);

// Create server
router.post('/', async (req: any, res) => {
    try {
        const { name } = req.body;

        // Create the server first
        const server = await Server.create({
            name,
            ownerId: req.user.userId,
            members: [req.user.userId],
            channels: []
        });

        // Create a default 'general' channel
        const generalChannel = await Channel.create({
            name: 'general',
            serverId: server._id,
            type: 'text'
        });

        // Add the channel to the server
        server.channels.push(generalChannel._id as any);
        await server.save();

        res.json(server);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
});

// Add member
router.post('/:id/members', async (req: any, res) => {
    try {
        const { userId } = req.body;
        const server = await Server.findById(req.params.id);
        if (!server) return res.status(404).json({ message: 'Server not found' });

        if (server.ownerId.toString() !== req.user.userId) {
            return res.status(403).json({ message: 'Only owner can add members' });
        }

        if (!server.members.includes(userId)) {
            server.members.push(userId);
            await server.save();
        }

        const populatedServer = await Server.findById(req.params.id)
            .populate('channels')
            .populate('members', 'username email avatar status');

        const io = req.app.get('io');
        // Notify everyone in the server room
        io.to(`server:${req.params.id}`).emit('member_added', {
            serverId: req.params.id,
            server: populatedServer
        });

        // Also notify the specific user room (user:userId)
        io.to(`user:${userId}`).emit('member_added', {
            serverId: req.params.id,
            server: populatedServer
        });

        res.json(populatedServer);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
});

// My servers
router.get('/my', async (req: any, res) => {
    try {
        const servers = await Server.find({ members: req.user.userId })
            .populate('channels')
            .populate('members', 'username email avatar status');
        res.json(servers);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
});

export default router;

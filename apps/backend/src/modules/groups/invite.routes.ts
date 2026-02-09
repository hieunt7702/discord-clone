import { Router } from 'express';
import Invite from '@models/Invite';
import Server from '@models/Server';
import { authMiddleware } from '@middlewares/auth';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

router.use(authMiddleware);

// Create an invite link for a server
router.post('/server/:serverId', async (req: any, res) => {
    try {
        const { serverId } = req.params;
        const server = await Server.findById(serverId);
        if (!server) return res.status(404).json({ message: 'Server not found' });

        // Only members/owner can create invites
        const isMember = server.members.some(m => m.toString() === req.user.userId);
        if (!isMember) {
            return res.status(403).json({ message: 'Only members can create invites' });
        }

        // Generate a random code
        const code = uuidv4().substring(0, 8);

        const invite = await Invite.create({
            code,
            serverId,
            inviterId: req.user.userId,
            // default 7 days expiration
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        });

        res.json(invite);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
});

// Get invite info
router.get('/:code', async (req, res) => {
    try {
        const invite = await Invite.findOne({ code: req.params.code }).populate('serverId', 'name icon');
        if (!invite) return res.status(404).json({ message: 'Invite not found' });

        if (invite.expiresAt && invite.expiresAt < new Date()) {
            return res.status(410).json({ message: 'Invite expired' });
        }

        res.json(invite);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
});

// Join server via invite code
router.post('/:code/join', async (req: any, res) => {
    try {
        const invite = await Invite.findOne({ code: req.params.code });
        if (!invite) return res.status(404).json({ message: 'Invite not found' });

        if (invite.expiresAt && invite.expiresAt < new Date()) {
            return res.status(410).json({ message: 'Invite expired' });
        }

        const server = await Server.findById(invite.serverId).populate('channels');
        if (!server) return res.status(404).json({ message: 'Server no longer exists' });

        // Add user to server if not already a member
        const isMember = server.members.some(m => m.toString() === req.user.userId);
        console.log(`User ${req.user.userId} joining server ${server._id}. Is already member: ${isMember}`);

        if (!isMember) {
            server.members.push(req.user.userId as any);
            await server.save();
            console.log(`User ${req.user.userId} added to server ${server._id}. New member count: ${server.members.length}`);
        }

        const populatedServer = await Server.findById(invite.serverId)
            .populate('channels')
            .populate('members', 'username email avatar status');

        const io = req.app.get('io');
        // Notify existing members
        io.to(`server:${invite.serverId}`).emit('member_added', {
            serverId: invite.serverId.toString(),
            server: populatedServer as any
        });

        // Notify the joining user specifically (in case they are not in server room yet)
        io.to(`user:${req.user.userId}`).emit('member_added', {
            serverId: invite.serverId.toString(),
            server: populatedServer as any
        });

        invite.uses += 1;
        await invite.save();

        res.json(populatedServer);
    } catch (err: any) {
        console.error('Join invite error:', err);
        res.status(400).json({ message: err.message });
    }
});

export default router;

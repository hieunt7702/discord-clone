import { Router } from 'express';
import Message from '@models/Message';
import { authMiddleware } from '@middlewares/auth';
import UserModel from '@models/User';

const router = Router();

router.use(authMiddleware);

// Get messages for a channel
router.get('/:channelId/messages', async (req, res) => {
    try {
        const messages = await Message.find({ channelId: req.params.channelId })
            .sort({ createdAt: 1 })
            .limit(50);

        // Map to include senderName
        const populatedMessages = await Promise.all(messages.map(async (msg) => {
            const sender = await UserModel.findById(msg.senderId);
            return {
                id: msg._id,
                channelId: msg.channelId,
                senderId: msg.senderId,
                senderName: sender?.username || 'Unknown',
                content: msg.content,
                createdAt: msg.createdAt
            };
        }));

        res.json(populatedMessages);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
});

export default router;

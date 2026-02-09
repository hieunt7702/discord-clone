import { Router } from 'express';
import Group from '@models/Group';
import { authMiddleware } from '@middlewares/auth';

const router = Router();

router.use(authMiddleware);

// Create group
router.post('/', async (req: any, res) => {
    try {
        const { name } = req.body;
        const group = await Group.create({
            name,
            ownerId: req.user.userId,
            members: [req.user.userId]
        });
        res.json(group);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
});

// Add member
router.post('/:id/members', async (req: any, res) => {
    try {
        const { userId } = req.body;
        const group = await Group.findById(req.params.id);
        if (!group) return res.status(404).json({ message: 'Group not found' });

        if (group.ownerId.toString() !== req.user.userId) {
            return res.status(403).json({ message: 'Only owner can add members' });
        }

        if (!group.members.includes(userId)) {
            group.members.push(userId);
            await group.save();
        }
        res.json(group);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
});

// My groups
router.get('/my', async (req: any, res) => {
    try {
        const groups = await Group.find({ members: req.user.userId });
        res.json(groups);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
});

export default router;

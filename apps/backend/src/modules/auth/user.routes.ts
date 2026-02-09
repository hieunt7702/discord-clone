import { Router } from 'express';
import User from '@models/User';
import { authMiddleware } from '@middlewares/auth';

const router = Router();

router.use(authMiddleware);

// Get all users (for inviting/adding members)
router.get('/', async (req, res) => {
    try {
        const users = await User.find({}, 'username email avatar status');
        res.json(users);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
});

export default router;

import { Router } from 'express';
import passport from 'passport';
import bcrypt from 'bcryptjs';
import User from '@models/User';
import { generateToken, TOKEN_EXPIRY_SECONDS } from '@utils/auth';

const router = Router();

// Register
router.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const passwordHash = await bcrypt.hash(password, 10);
        const user = await User.create({ username, email, passwordHash, status: 'online' });

        const token = generateToken(user.id, user.email);
        res.json({
            user: { id: user.id, username: user.username, email: user.email, status: user.status },
            token,
            expiresIn: TOKEN_EXPIRY_SECONDS
        });
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
});

// Login
router.post('/login', (req, res, next) => {
    passport.authenticate('local', { session: false }, (err: any, user: any, info: any) => {
        if (err || !user) return res.status(400).json({ message: info?.message || 'Login failed' });

        const token = generateToken(user.id, user.email);
        res.json({
            user: { id: user.id, username: user.username, email: user.email, avatar: user.avatar, status: user.status },
            token,
            expiresIn: TOKEN_EXPIRY_SECONDS
        });
    })(req, res, next);
});

// OAuth Callback Helper
const handleOAuthCallback = (req: any, res: any) => {
    const user = req.user;
    const token = generateToken(user.id, user.email);
    const data = JSON.stringify({
        user: { id: user.id, username: user.username, email: user.email, avatar: user.avatar, status: user.status },
        token,
        expiresIn: TOKEN_EXPIRY_SECONDS
    });
    // Send data back to frontend via script (postMessage or similar) or redirect with query
    res.send(`
    <script>
      window.opener.postMessage(${data}, "*");
      window.close();
    </script>
  `);
};

// Google
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback', passport.authenticate('google', { session: false }), handleOAuthCallback);

// Facebook
router.get('/facebook', passport.authenticate('facebook', { scope: ['email'] }));
router.get('/facebook/callback', passport.authenticate('facebook', { session: false }), handleOAuthCallback);

export default router;

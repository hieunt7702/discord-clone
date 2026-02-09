import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'secret';
const EXPIRES_IN = 24 * 60 * 60; // 24 hours in seconds

export const generateToken = (userId: string, email: string) => {
    return jwt.sign({ userId, email }, JWT_SECRET, { expiresIn: EXPIRES_IN });
};

export const verifyToken = (token: string) => {
    try {
        return jwt.verify(token, JWT_SECRET) as { userId: string, email: string };
    } catch (e) {
        return null;
    }
};

export const TOKEN_EXPIRY_SECONDS = EXPIRES_IN;

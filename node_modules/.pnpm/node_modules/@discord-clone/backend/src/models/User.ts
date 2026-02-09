import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
    username: string;
    email: string;
    passwordHash: string;
    avatar?: string;
    status: 'online' | 'offline' | 'idle' | 'dnd';
}

const UserSchema: Schema = new Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    avatar: { type: String },
    status: { type: String, enum: ['online', 'offline', 'idle', 'dnd'], default: 'offline' },
}, { timestamps: true });

export default mongoose.model<IUser>('User', UserSchema);
